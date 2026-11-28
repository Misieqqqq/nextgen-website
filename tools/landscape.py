#!/usr/bin/env python3
"""Generate the original voxel-style landscape used as the site background.

All artwork is procedurally generated here: no Minecraft screenshots,
textures or official artwork are used. Output: tools/landscape.svg
(source), which tools/render.js rasterises into optimised WebP/JPEG files.
"""
import math
import random
from pathlib import Path

W, H = 2400, 1350
HORIZON = 820  # y of the lake surface
rnd = random.Random(7)

out = []
add = out.append


def ridge(block, base, amp, freqs, seed, x0=0, x1=W):
    """Return stepped heights (one per block column)."""
    r = random.Random(seed)
    phases = [r.uniform(0, math.tau) for _ in freqs]
    cols = []
    for i in range((x1 - x0) // block + 2):
        x = x0 + i * block
        h = 0.0
        for (f, a), p in zip(freqs, phases):
            h += a * math.sin(x * f + p)
        h += r.uniform(-0.12, 0.12)
        valley = 1 - 0.75 * math.exp(-((x - 1700) / 420) ** 2)  # keep the sun visible
        y = base - amp * (h + 1.2) * valley + amp * 0.6
        cols.append(round(y / block) * block)
    return cols


def stepped_path(cols, block, bottom, x0=0):
    d = [f"M{x0} {bottom}"]
    for i, y in enumerate(cols):
        x = x0 + i * block
        d.append(f"L{x} {y}L{x + block} {y}")
    d.append(f"L{x0 + len(cols) * block} {bottom}Z")
    return "".join(d)


add(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" shape-rendering="crispEdges">')
add("""<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
 <stop offset="0" stop-color="#071012"/>
 <stop offset=".35" stop-color="#0E2A2A"/>
 <stop offset=".55" stop-color="#2C4A3F"/>
 <stop offset=".66" stop-color="#8A7A55"/>
 <stop offset=".72" stop-color="#E0A766"/>
 <stop offset="1" stop-color="#E0A766"/>
</linearGradient>
<radialGradient id="glow" cx=".71" cy=".42" r=".5">
 <stop offset="0" stop-color="#FFD9A0" stop-opacity=".75"/>
 <stop offset=".35" stop-color="#F0A866" stop-opacity=".28"/>
 <stop offset="1" stop-color="#F0A866" stop-opacity="0"/>
</radialGradient>
<linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
 <stop offset="0" stop-color="#6E6A4E"/>
 <stop offset=".25" stop-color="#2A4440"/>
 <stop offset="1" stop-color="#0A1517"/>
</linearGradient>
<linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
 <stop offset="0" stop-color="#E9B57A" stop-opacity="0"/>
 <stop offset="1" stop-color="#E9B57A" stop-opacity=".35"/>
</linearGradient>
</defs>""")
add(f'<rect width="{W}" height="{H}" fill="url(#sky)"/>')

# stars (tiny squares in the upper sky)
for _ in range(140):
    x, y = rnd.randrange(0, W, 4), rnd.randrange(0, 420, 4)
    s = rnd.choice((3, 3, 4, 6))
    add(f'<rect x="{x}" y="{y}" width="{s}" height="{s}" fill="#DFF5EC" opacity="{rnd.uniform(.15, .6):.2f}"/>')

# square sun + glow
add(f'<rect width="{W}" height="{H}" fill="url(#glow)"/>')
sx, sy, ss = 1700, 560, 120
add(f'<rect x="{sx - ss // 2 - 24}" y="{sy - ss // 2 - 24}" width="{ss + 48}" height="{ss + 48}" fill="#FFE2B0" opacity=".18"/>')
add(f'<rect x="{sx - ss // 2}" y="{sy - ss // 2}" width="{ss}" height="{ss}" fill="#FFE7C0"/>')

# blocky clouds
for cx, cy, cw, op in ((260, 300, 9, .10), (820, 220, 12, .08), (1880, 340, 10, .10), (2150, 180, 7, .07), (1200, 400, 8, .12)):
    b = 24
    for row, (off, n) in enumerate(((2, cw - 4), (0, cw), (1, cw - 2))):
        add(f'<rect x="{cx + off * b}" y="{cy + row * b}" width="{n * b}" height="{b}" fill="#F6E1C4" opacity="{op}"/>')

# mountain layers: far -> near
layers = [
    # block, base, amp, freqs, seed, fill, snow
    (16, 600, 170, [(0.0021, 1.0), (0.0057, .45), (0.013, .2)], 11, "#5C6B66", "#C9D3CC"),
    (20, 680, 150, [(0.0017, 1.0), (0.0049, .5), (0.011, .22)], 23, "#3E534D", "#9FB2AA"),
    (24, 760, 110, [(0.0026, 1.0), (0.0071, .4), (0.016, .18)], 37, "#22362F", None),
]
for block, base, amp, freqs, seed, fill, snow in layers:
    cols = ridge(block, base, amp, freqs, seed)
    add(f'<path d="{stepped_path(cols, block, HORIZON)}" fill="{fill}"/>')
    if snow:
        thresh = min(cols) + block * 3
        for i, y in enumerate(cols):
            if y < thresh:
                add(f'<rect x="{i * block}" y="{y}" width="{block}" height="{block}" fill="{snow}" opacity=".7"/>')


def pine(x, ground, b, color, tall):
    trunk = "#1A1410"
    add(f'<rect x="{x + b}" y="{ground - b * 2}" width="{b}" height="{b * 2}" fill="{trunk}"/>')
    widths = [3, 3, 2, 2, 1] if tall else [3, 2, 1]
    y = ground - b * 2
    for w in widths:
        y -= b
        add(f'<rect x="{x + b * (1 - (w - 1) / 2) - (b / 2 if w % 2 == 0 else 0):.0f}" y="{y}" width="{b * w}" height="{b}" fill="{color}"/>')


# forested near shore hills (two banks)
for x0, x1, seed in ((0, 1000, 51), (1760, W, 63)):
    b = 16
    cols = ridge(b, HORIZON - 40, 50, [(0.004, 1.0), (0.011, .4)], seed, x0, x1)
    add(f'<path d="{stepped_path(cols, b, HORIZON + 8, x0)}" fill="#14241E"/>')
    for i, y in enumerate(cols):
        if rnd.random() < .55:
            pine(x0 + i * b - b, y + 4, 12, rnd.choice(("#0F2A20", "#123326", "#0C2219")), rnd.random() < .5)

# lake
add(f'<rect y="{HORIZON}" width="{W}" height="{H - HORIZON}" fill="url(#water)"/>')
# sun reflection streaks
for k in range(14):
    w = max(24, 220 - k * 14 + rnd.randrange(-20, 20, 4))
    y = HORIZON + 12 + k * 22
    add(f'<rect x="{sx - w // 2 + rnd.randrange(-16, 16, 4)}" y="{y}" width="{w}" height="6" fill="#FFD9A0" opacity="{max(.05, .55 - k * .035):.2f}"/>')
# ripple lines
for _ in range(60):
    y = rnd.randrange(HORIZON + 20, H - 60, 6)
    add(f'<rect x="{rnd.randrange(0, W, 8)}" y="{y}" width="{rnd.randrange(40, 180, 8)}" height="3" fill="#9FC9B8" opacity="{rnd.uniform(.04, .12):.2f}"/>')

# foreground cliffs with a cave mouth on the left, grass-topped blocks
b = 48
left = [HORIZON + 60, HORIZON - 40, HORIZON - 40, HORIZON + 10, HORIZON + 10, HORIZON + 106, HORIZON + 154, HORIZON + 250, H]
for i, y in enumerate(left):
    x = i * b
    add(f'<rect x="{x}" y="{y}" width="{b}" height="{H - y}" fill="#0C1513"/>')
    add(f'<rect x="{x}" y="{y}" width="{b}" height="10" fill="#1E5A3E"/>')
    add(f'<rect x="{x}" y="{y + 10}" width="{b}" height="6" fill="#16352A"/>')
# cave opening (darker recess) with faint emerald ore glints
add(f'<rect x="{b}" y="{HORIZON + 60}" width="{b * 3}" height="{b * 2}" fill="#05090A"/>')
for gx, gy in ((b + 20, HORIZON + 140), (b * 3 + 8, HORIZON + 92), (b * 2 + 30, HORIZON + 176)):
    add(f'<rect x="{gx}" y="{gy}" width="8" height="8" fill="#35E6A0" opacity=".55"/>')
right = [H, HORIZON + 200, HORIZON + 120, HORIZON + 120, HORIZON + 40, HORIZON - 20]
for i, y in enumerate(right):
    x = W - (len(right) - i) * b
    add(f'<rect x="{x}" y="{y}" width="{b}" height="{H - y}" fill="#0C1513"/>')
    add(f'<rect x="{x}" y="{y}" width="{b}" height="10" fill="#1E5A3E"/>')
    add(f'<rect x="{x}" y="{y + 10}" width="{b}" height="6" fill="#16352A"/>')
pine(W - 4 * b + 4, HORIZON + 120, 20, "#0B2219", True)
pine(W - b * 2 + 6, HORIZON - 20, 18, "#0E281E", True)

add("</svg>")
dest = Path(__file__).resolve().parent / "landscape.svg"
dest.write_text("\n".join(out))
print(dest, dest.stat().st_size, "bytes")
