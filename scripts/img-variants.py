"""Make smaller copies of every photo in public/img/photos for responsive loading.

Writes public/img/sz/<width>/<name>.webp for widths 480, 828 and 1280.
Run again after adding or replacing photos:  python3 scripts/img-variants.py
"""
import os, glob
from PIL import Image

SRC = "public/img/photos"
WIDTHS = (480, 828, 1280)
QUALITY = {480: 70, 828: 72, 1280: 74}

made = 0
for f in sorted(glob.glob(f"{SRC}/*.webp")):
    name = os.path.basename(f)
    im = None
    for w in WIDTHS:
        out = f"public/img/sz/{w}/{name}"
        if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(f):
            continue
        if im is None:
            im = Image.open(f)
            im.load()
        os.makedirs(os.path.dirname(out), exist_ok=True)
        r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(out, "WEBP", quality=QUALITY[w], method=6)
        made += 1
print("variants written:", made)
