"""Differential testing of arbitrary-edge Boolean operations and signed sizing."""
import json

import gdstk

PRECISION = 1e-6
AREA_LIMIT = 0.004
ENGINES = ("wasm-gc", "js")


def rect(x0, y0, x1, y1):
    return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]


def region(points, *holes):
    return {"outer": points, "holes": holes}


def seeds():
    box = region(rect(0, 0, 20, 20))
    notch = region([(0, 0), (19, 0), (19, 20), (12, 20), (12, 7),
                    (7, 7), (7, 20), (0, 20)])
    donut = region(rect(0, 0, 25, 25), rect(5, 5, 19, 18))
    diamond = region([(0, 8), (8, 0), (20, 12), (12, 20)])
    return [
        ("overlap", [box], [region(rect(9, -4, 23, 10))], 2, -1),
        ("concave", [notch], [region(rect(2, 9, 22, 14))], 1.5, -2),
        ("collinear", [box, region(rect(20, 4, 28, 17))],
         [region(rect(7, 0, 14, 10))], 1, -4),
        ("vertex", [box, region(rect(20, 20, 28, 31))],
         [region(rect(0, -5, 9, 0))], 1, -1),
        ("hole", [donut], [region(rect(14, -5, 21, 28))], 2, -1),
        ("island", [donut, region(rect(8, 7, 15, 14))],
         [region(rect(11, 10, 17, 13))], 1.25, -1.25),
        ("keyhole", [region([(0, 0), (5, 0), (5, 4), (5, 14), (16, 14),
                            (16, 4), (5, 4), (5, 0), (23, 0), (23, 21), (0, 21)])],
         [region(rect(12, 11, 24, 15))], 1, -1),
        ("cross", [diamond], [region(rect(4, 4, 15, 25))], 2, -3),
        ("acute", [region([(0, 0), (26, 2), (2, 6)])],
         [region(rect(4, -2, 7, 10))], 2, -0.5),
        ("neck", [region([(0, 0), (6, 0), (6, 2), (10, 2), (10, 0), (16, 0),
                          (16, 8), (10, 8), (10, 4), (6, 4), (6, 8), (0, 8)])],
         [region(rect(5, 4, 12, 6))], 2, -1.25),
        ("disappear", [region(rect(0, 0, 4, 4)), region(rect(6, 0, 19, 13))],
         [region(rect(2, 2, 8, 11))], 2, -3),
        ("union_duplicates", [diamond, diamond, notch],
         [region([(0, 9), (3, 25), (18, 18), (22, 6)])], 1, -1),
    ]


def transform(regions, c, s, reflect):
    # Integer coefficients on a decimal lattice preserve exact collinear cases.
    def ring(points):
        y_sign = -1 if reflect else 1
        return [((x*c-y_sign*y*s)/1000 + 73, (x*s+y_sign*y*c)/1000 - 39)
                for x, y in points]
    return [region(ring(item["outer"]), *(ring(h) for h in item["holes"])) for item in regions]


def polygons(regions):
    shapes = []
    for item in regions:
        if item["holes"]:
            shapes.extend(gdstk.boolean([item["outer"]], item["holes"], "not", precision=PRECISION))
        else:
            shapes.append(gdstk.Polygon(item["outer"]))
    return shapes


def area(shapes):
    return sum(shape.area() for shape in shapes)


def topology_of(polys):
    # Split weakly simple output at repeated vertices. Zero-area bridges
    # disappear and point-only joins become separate components.
    outer = holes = 0
    for poly in polys:
        points = [tuple(map(float, p)) for p in poly.points]
        order = []
        slots = {}
        signed_areas = []
        for p in points + points[:1]:
            if p not in slots:
                slots[p] = len(order)
                order.append(p)
                continue
            start = slots[p]
            loop = order[start:] + [p]
            signed = sum((a[0] - p[0]) * (b[1] - p[1]) - (a[1] - p[1]) * (b[0] - p[0])
                         for a, b in zip(loop, loop[1:]))
            if abs(signed) > 1e-10:
                signed_areas.append(signed)
            for v in order[start + 1:]:
                del slots[v]
            del order[start + 1:]
        orientation = 1 if sum(signed_areas) >= 0 else -1
        outer += sum(s * orientation > 0 for s in signed_areas)
        holes += sum(s * orientation < 0 for s in signed_areas)
    return outer, holes


def inset_topology(shapes):
    inset = gdstk.offset(shapes, -32 * PRECISION, use_union=True, precision=PRECISION)
    return topology_of(inset)


def run_geometry_suite(bridge):
    rows = []
    # Seven layouts per base case, including rotations, mirror and scaled mirror.
    variants = [
        ("grid", 1000, 0, False), ("45deg", 707, 707, False),
        ("17deg", 956, 292, False), ("-23deg", 921, -391, False),
        ("90deg", 0, 1000, False), ("mirror", 1000, 0, True),
        ("scaled_mirror", 1200, 400, True),
    ]
    for transform_name, c, s, reflect in variants:
        for name, raw_a, raw_b, grow, shrink in seeds():
            a, b = transform(raw_a, c, s, reflect), transform(raw_b, c, s, reflect)
            a_polys, b_polys = polygons(a), polygons(b)
            for op, distance in (("or", 0), ("and", 0), ("xor", 0), ("not", 0),
                                 ("offset", grow), ("offset", shrink)):
                label = f"{name}/{transform_name}/{op}/{distance:g}"
                if op == "offset":
                    expected = gdstk.offset(a_polys, distance, join="miter", tolerance=2,
                                            precision=PRECISION, use_union=True)
                else:
                    expected = gdstk.boolean(a_polys, b_polys, op, precision=PRECISION)
                request = json.dumps({"op": op, "a": a, "b": b, "distance": distance,
                                      "precision": PRECISION}).encode()
                reference = inset_topology(expected)
                previous = None
                delta = symmetric = 0
                for engine in ENGINES:
                    status, output = bridge.call(engine, 16, request)
                    result = json.loads(output)
                    if status or not result.get("ok"):
                        raise AssertionError(f"{label}/{engine}: {result}")
                    actual_regions = result["regions"]
                    if previous is not None and previous != actual_regions:
                        raise AssertionError(f"{label}: engines disagree")
                    previous = actual_regions
                    actual = polygons(actual_regions)
                    delta = abs(area(expected) - area(actual))
                    symmetric = sum(
                        area(gdstk.boolean(first, second, "not", precision=PRECISION))
                        for first, second in ((actual, expected), (expected, actual))
                    )
                    # Remove point-only joins and microscopic rounding slivers
                    # before comparing the two representations' topology.
                    topology = inset_topology(actual)
                    if delta > AREA_LIMIT or symmetric > AREA_LIMIT or topology != reference:
                        raise AssertionError(
                            f"{label}/{engine}: area delta={delta:g}, xor={symmetric:g}, "
                            f"(components, holes)={topology} expected={reference}"
                        )
                rows.append((label, delta, symmetric))
    assert len(rows) == 504
    return rows


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Enable Python assertions for the geometry oracle.")
    from oracle_runner import BridgeClient

    bridge = BridgeClient()
    try:
        rows = run_geometry_suite(bridge)
    finally:
        bridge.close()
    print(f"{len(rows)} geometry fixtures x {len(ENGINES)} engines, "
          f"max area delta {max(r[1] for r in rows):.6g} DBU², "
          f"max symmetric difference {max(r[2] for r in rows):.6g} DBU²")
