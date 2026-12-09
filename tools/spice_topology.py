"""Independent topology checks for the CLI's four-terminal MOS netlists."""
from collections import Counter
from dataclasses import dataclass
from math import isclose


@dataclass(frozen=True)
class Mos:
    d: str
    g: str
    s: str
    b: str
    model: str
    w: float
    l: float

    @property
    def terminals(self):
        return {self.d, self.s}

    def other(self, node):
        assert node in self.terminals and len(self.terminals) == 2, self
        return next(iter(self.terminals - {node}))


def parse_deck(name, ports, text):
    head, *body, end = text.splitlines()
    assert head.split() == [".SUBCKT", name, *ports], head
    assert end.split() == [".ENDS", name], end
    devices = []
    for i, line in enumerate(body, 1):
        ident, d, g, s, b, model, w, l = line.split()
        assert ident == f"M{i}", ident
        assert model in ("NMOS", "PMOS") and b == {"NMOS": "GND", "PMOS": "VDD"}[model], line
        assert w.startswith("W=") and w.endswith("u"), line
        assert l.startswith("L=") and l.endswith("u"), line
        assert len({d, s}) == 2, line
        devices.append(Mos(d, g, s, b, model, float(w[2:-1]), float(l[2:-1])))
    return devices


def dimensions(device, width, length):
    assert isclose(device.w, width, rel_tol=1e-12), device
    assert isclose(device.l, length, rel_tol=1e-12), device
    assert isclose(device.w / device.l, width / length, rel_tol=1e-12), device


def verify_inverter(paired, gate, output):
    assert len(paired) == 2 and {d.model for d in paired} == {"NMOS", "PMOS"}, paired
    for d in paired:
        assert d.g == gate and d.d == output and d.s == d.b, d
        dimensions(d, 1.0 if d.model == "NMOS" else 1.2, 0.2)


def verify_inv(text):
    devices = parse_deck("INV", ["IN", "OUT", "VDD", "GND"], text)
    verify_inverter(devices, "IN", "OUT")


def verify_nand(text):
    devices = parse_deck("NAND2_X1", ["VDD", "GND", "A", "B", "Y"], text)
    assert Counter((d.g, d.model) for d in devices) == {
        ("A", "NMOS"): 1, ("A", "PMOS"): 1, ("B", "NMOS"): 1, ("B", "PMOS"): 1,
    }, devices
    by_gate = {(d.g, d.model): d for d in devices}
    for d in devices:
        dimensions(d, 1.0 if d.model == "NMOS" else 1.2, 0.35)
        if d.model == "PMOS":
            assert (d.d, d.s) == ("Y", "VDD"), d
    middle = by_gate["A", "NMOS"].other("GND")
    assert middle not in {"VDD", "GND", "Y", "A", "B"}
    assert by_gate["B", "NMOS"].terminals == {middle, "Y"}, devices


def verify_ring(text):
    devices = parse_deck("RING_OSC_5_TOP", ["VDD", "GND", "OSC_OUT"], text)
    assert len(devices) == 10, devices
    next_stage = {}
    for gate in {d.g for d in devices}:
        pair = [d for d in devices if d.g == gate]
        output = pair[0].d
        assert gate not in ("GND", "VDD") and output not in ("GND", "VDD"), pair
        verify_inverter(pair, gate, output)
        next_stage[gate] = output
    gate = "OSC_OUT"
    visited = set()
    for _ in range(5):
        assert gate not in visited
        visited.add(gate)
        gate = next_stage[gate]
    assert gate == "OSC_OUT" and visited == next_stage.keys(), next_stage


def verify_sram(text):
    ports = ["VDD", "GND"] + [f"{p}{i}" for i in range(4) for p in ("WL", "BL", "BLB")]
    devices = parse_deck("SRAM_4X4_6T", ports, text)
    assert Counter(d.model for d in devices) == {"NMOS": 64, "PMOS": 32}
    access = [d for d in devices if d.g in ports]
    assert len(access) == 32
    q_nodes = set()
    used = set()
    for row in range(4):
        for col in range(4):
            wl = f"WL{row}"
            bitlines = [f"BL{col}", f"BLB{col}"]
            storage = []
            for bitline in bitlines:
                matches = [d for d in access if d.g == wl and bitline in d.terminals]
                device, = matches
                assert device.model == "NMOS"
                dimensions(device, 0.65, 0.2)
                storage.append(device.other(bitline))
                used.add(device)
            q, qb = storage
            assert q != qb and {q, qb}.isdisjoint(set(ports) | q_nodes)
            q_nodes.update(storage)
            for node, gate in [(q, qb), (qb, q)]:
                for model, rail, width in [("PMOS", "VDD", 0.9), ("NMOS", "GND", 1.2)]:
                    device, = (d for d in devices if d.g == gate and d.model == model
                               and d.terminals == {rail, node})
                    assert device.s == rail and device.d == node
                    dimensions(device, width, 0.2)
                    used.add(device)
    assert len(q_nodes) == 32 and used == set(devices)


FIXTURES = {
    0: ("nand2", verify_nand),
    3: ("ring oscillator", verify_ring),
    4: ("inverter", verify_inv),
    5: ("SRAM 4x4 6T", verify_sram),
}
