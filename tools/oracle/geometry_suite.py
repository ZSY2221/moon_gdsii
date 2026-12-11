"""Differential testing of arbitrary-edge Boolean operations and signed sizing."""
import json
from math import cos, sin, tau

import gdstk

PRECISION = 1e-6
FINE_PRECISION = 1e-7
TRANSLATED_PRECISION = 2 ** -22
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


def polygons(regions, precision):
    shapes = []
    for item in regions:
        if item["holes"]:
            shapes.extend(gdstk.boolean([item["outer"]], item["holes"], "not", precision=precision))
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


def inset_topology(shapes, precision):
    inset = gdstk.offset(shapes, -32 * precision, use_union=True, precision=precision)
    return topology_of(inset)


def reference_step(a, b, op, distance, precision):
    if op == "offset":
        return gdstk.offset(a, distance, join="miter", tolerance=2,
                            precision=precision, use_union=True)
    return gdstk.boolean(a, b, op, precision=precision)


def compare_geometry(bridge, label, a, b, op, distance, precision, expected, area_limit,
                     *, reference_origin=None):
    request = json.dumps({"op": op, "a": a, "b": b, "distance": distance,
                          "precision": precision}).encode()
    def topology(shapes):
        if reference_origin is not None:
            return topology_of(shapes)
        return inset_topology(shapes, precision)

    expected_topology = topology(expected)
    previous = None
    max_delta = max_symmetric = 0.0
    for engine in ENGINES:
        status, output = bridge.call(engine, 16, request)
        result = json.loads(output)
        if status or not result.get("ok"):
            raise AssertionError(f"{label}/{engine}, grid {precision:g}: {result}")
        actual_regions = result["regions"]
        if previous is not None and previous != actual_regions:
            raise AssertionError(f"{label}, grid {precision:g}: engines disagree")
        previous = actual_regions
        actual_positions = actual_regions
        if reference_origin is not None:
            x, y = reference_origin
            actual_positions = translate(actual_regions, -x, -y)
        actual = polygons(actual_positions, precision)
        delta = abs(area(expected) - area(actual))
        symmetric = sum(
            area(gdstk.boolean(first, second, "not", precision=precision))
            for first, second in ((actual, expected), (expected, actual))
        )
        # Remove point contacts and rounding slivers from the topology comparison.
        actual_topology = topology(actual)
        if delta > area_limit or symmetric > area_limit or actual_topology != expected_topology:
            raise AssertionError(
                f"{label}/{engine}, grid {precision:g}: area delta={delta:g}, xor={symmetric:g}, "
                f"limit={area_limit:g}, (components, holes)={actual_topology} expected={expected_topology}"
            )
        max_delta = max(max_delta, delta)
        max_symmetric = max(max_symmetric, symmetric)
    return (label, max_delta, max_symmetric), previous


def compare_layout(bridge, name, a, b, grow, shrink, precision, area_limit):
    a_polys, b_polys = polygons(a, precision), polygons(b, precision)
    for op, distance in (("or", 0), ("and", 0), ("xor", 0), ("not", 0),
                         ("offset", grow), ("offset", shrink)):
        expected = reference_step(a_polys, b_polys, op, distance, precision)
        row, _ = compare_geometry(
            bridge, f"{name}/{op}/{distance:g}", a, b, op, distance, precision, expected, area_limit,
        )
        if name == "long_trace/45deg" and op == "offset" and distance > 0:
            # A one-step disagreement on the short edge adds a long sliver.
            assert row[1] < 1.0e-8 and row[2] == 0.0, (precision, row)
        yield row


def run_geometry_suite(bridge, *, precision=PRECISION):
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
            rows.extend(compare_layout(
                bridge, f"{name}/{transform_name}", a, b, grow, shrink, precision,
                AREA_LIMIT * precision / PRECISION,
            ))
    assert len(rows) == 504
    return rows


def faceted_circle(x, y, radius, count):
    # Decimal rounding fixes the polygon fixture instead of depending on the
    # last binary digit returned by a host's trigonometric library.
    return [(round(x + radius * cos(tau * i / count), 7),
             round(y + radius * sin(tau * i / count), 7))
            for i in range(count)]


def stress_seeds():
    holes = [rect(2 + 5 * i, 2 + 5 * j, 4 + 5 * i, 4 + 5 * j)
             for i in range(5) for j in range(4)]
    neck = [
        (0, 0), (2, 0), (2, 0.9998), (4, 0.9998), (4, 0), (6, 0),
        (6, 2), (4, 2), (4, 1.0002), (2, 1.0002), (2, 2), (0, 2),
    ]
    return [
        ("acute_bevel", [region([(0, 0), (47, 0.19), (1.25, 1.7)])],
         [region(rect(11, -0.5, 16, 1.4))], 0.4, -0.05),
        ("faceted_annulus", [region(faceted_circle(0, 0, 8, 36),
                                     faceted_circle(0.5, 0, 3, 24))],
         [region(faceted_circle(4.2, -0.8, 6, 32))], 0.5, -0.4),
        ("dense_holes", [region(rect(0, 0, 27, 22), *holes)],
         [region([(3, -1), (26, 12), (24, 19), (1, 5)])], 0.22, -0.31),
        ("long_trace", [region(rect(0, 0, 4096, 0.0625))],
         [region([(37.0, -0.05), (40.0, 0.09), (41.0, 0.09), (38.0, -0.05)])],
         0.0207, -0.0129),
        ("narrow_neck", [region(neck)], [region(rect(2.9, 0.9, 3.1, 1.1))],
         0.00021, -0.00012),
    ]


def compare_chain(bridge, name, layer, transform_name, c, s, reflect, precision, area_limit):
    steps = [
        ("or", [region(rect(5, -1, 26, 3.25))], 0),
        ("and", [region([(1, 1), (28, 3), (26, 19), (0, 21)])], 0),
        ("not", [region(rect(5.1, 5.3, 9.6, 18.5))], 0),
        ("xor", [region(rect(15.2, 5.7, 24.1, 11.8))], 0),
        ("offset", [], 0.25),
        ("offset", [], -0.125),
    ]
    actual = transform(layer, c, s, reflect)
    expected = polygons(actual, precision)
    for i, (op, mask, distance) in enumerate(steps, start=1):
        b = transform(mask, c, s, reflect)
        expected = reference_step(expected, polygons(b, precision), op, distance, precision)
        if not expected:
            raise AssertionError(f"{name}/{transform_name}/{i}: chain must retain material")
        row, actual = compare_geometry(
            bridge, f"{name}/{transform_name}/{i}/{op}", actual, b, op, distance,
            precision, expected, area_limit,
        )
        yield row


def run_geometry_stress_suite(bridge, *, precision=PRECISION):
    rows = []
    # The absolute area budget scales with grid pitch. The longer perimeter
    # of the 4096 DBU strip permits a larger grid-rounding budget.
    normal_limit = AREA_LIMIT * precision / PRECISION
    variants = [("grid", 1000, 0, False), ("45deg", 707, 707, False),
                ("scaled_mirror", 1200, 400, True)]
    cases = stress_seeds()
    for transform_name, c, s, reflect in variants:
        for name, raw_a, raw_b, grow, shrink in cases:
            a, b = transform(raw_a, c, s, reflect), transform(raw_b, c, s, reflect)
            limit = 5 * normal_limit if name == "long_trace" else normal_limit
            rows.extend(compare_layout(
                bridge, f"{name}/{transform_name}", a, b, grow, shrink, precision, limit,
            ))
        rows.extend(compare_chain(
            bridge, "mask_chain", cases[2][1], transform_name, c, s, reflect, precision, normal_limit,
        ))
    assert len(rows) == 108
    return rows


def translate(regions, x, y):
    def ring(points):
        return [(px + x, py + y) for px, py in points]

    return [region(ring(item["outer"]), *(ring(h) for h in item["holes"])) for item in regions]


def run_geometry_translation_suite(bridge):
    # Near the signed INT4 limit, this step is one Double ULP. Rebasing the
    # reference preserves it without magnifying coordinates in gdstk's grid.
    precision = TRANSLATED_PRECISION
    origin = (2e9, 2e9)
    a = [region(rect(0, 0, 4, 4 * precision))]
    b = [region(rect(1, 2 * precision, 3, 8 * precision))]
    shifted_a = translate(a, *origin)
    rows = []
    for op, mask, distance in (
        ("or", [], 0), ("or", b, 0), ("and", b, 0), ("not", b, 0),
        ("xor", b, 0), ("offset", [], 2 * precision), ("offset", [], -precision),
    ):
        expected = reference_step(polygons(a, precision), polygons(mask, precision),
                                  op, distance, precision)
        label = f"translated_strip/{op}/{distance:g}" if mask else f"translated_single/{op}/{distance:g}"
        row, _ = compare_geometry(
            bridge, label, shifted_a, translate(mask, *origin), op, distance,
            precision, expected, 1e-12, reference_origin=origin,
        )
        rows.append(row)
    return rows


def run_geometry_checks(bridge):
    return [
        ("Original layouts", PRECISION, run_geometry_suite(bridge)),
        ("Original layouts", FINE_PRECISION, run_geometry_suite(bridge, precision=FINE_PRECISION)),
        ("Stress layouts and chains", PRECISION, run_geometry_stress_suite(bridge)),
        ("Stress layouts and chains", FINE_PRECISION,
         run_geometry_stress_suite(bridge, precision=FINE_PRECISION)),
        ("INT4-adjacent translation", TRANSLATED_PRECISION, run_geometry_translation_suite(bridge)),
    ]


def geometry_summary(rows):
    return max(rows, key=lambda row: row[1]), max(rows, key=lambda row: row[2])


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Enable Python assertions for the geometry oracle.")
    from oracle_runner import BridgeClient

    bridge = BridgeClient()
    try:
        for category, precision, rows in run_geometry_checks(bridge):
            worst_area, worst_xor = geometry_summary(rows)
            print(f"{category}, {precision:.7g} DBU grid: {len(rows)} operations x {len(ENGINES)} engines, "
                  f"max area delta {worst_area[1]:.6g} DBU² ({worst_area[0]}), "
                  f"max symmetric difference {worst_xor[2]:.6g} DBU² ({worst_xor[0]})")
    finally:
        bridge.close()
