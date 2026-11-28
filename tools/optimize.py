#!/usr/bin/env python3
"""Convert rendered PNGs into compressed web assets."""
from pathlib import Path
from PIL import Image, ImageFilter

here = Path(__file__).resolve().parent
img = here.parent / "assets/img"
src = Image.open(here / "build/landscape.png").convert("RGB")
# A light blur softens the scene behind text while keeping the voxel shapes.
soft = src.filter(ImageFilter.GaussianBlur(1.6))
for w, name in ((2400, "bg-2400"), (1440, "bg-1440"), (900, "bg-900")):
    im = soft.resize((w, round(w * 1350 / 2400)), Image.LANCZOS)
    im.save(img / f"{name}.webp", "WEBP", quality=72, method=6)
    im.save(img / f"{name}.jpg", "JPEG", quality=74, optimize=True, progressive=True)
og = Image.open(here / "build/og-image.png").convert("RGB")
og.save(img / "og-image.jpg", "JPEG", quality=82, optimize=True)
for p in sorted(img.iterdir()):
    print(f"{p.name:20} {p.stat().st_size / 1024:8.1f} KB")
