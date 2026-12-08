"""Share-preview images: one 1200x630 JPG per image used as a page's og:image.
Run after adding or changing a page photo or regenerating the reports:  python3 scripts/og-images.py
Writes public/img/og/<name>.jpg; src/lib/seo.ts points og:image at these files."""
import glob, json, os, re
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.abspath(__file__)) + "/.."
OUT = f"{ROOT}/public/img/og"
W, H = 1200, 630
os.makedirs(OUT, exist_ok=True)

def og_name(src):  # keep in step with ogImage() in src/lib/seo.ts
    return re.sub(r"[^a-z0-9]+", "-", src.lower().rsplit(".", 1)[0]).strip("-") + ".jpg"

srcs = set()
for f in glob.glob(f"{ROOT}/src/**/*.ts*", recursive=True):
    srcs |= set(re.findall(r"/img/photos/[\w.-]+\.webp", open(f).read()))
books = json.load(open(f"{ROOT}/src/data/pdfbooks.json"))
for b in books.values():
    srcs.add(f"{b['dir']}/001.webp")
    for g in b["goals"].values():
        srcs.add(f"{b['dir']}/{g['from']:03d}.webp")
srcs.add("/img/photos/campus-aerial.webp")

n = 0
for s in sorted(srcs):
    path = f"{ROOT}/public{s}"
    if not os.path.exists(path):
        continue
    im = Image.open(path).convert("RGB")
    if im.width / im.height >= 1.3:  # landscape photo: crop to fill
        k = max(W / im.width, H / im.height)
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        x, y = (im.width - W) // 2, int((im.height - H) * 0.35)
        out = im.crop((x, y, x + W, y + H))
    else:  # portrait (report pages): whole page centred on a blurred, darkened copy
        bg = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
        bg = bg.crop((0, (bg.height - H) // 2, W, (bg.height - H) // 2 + H)).filter(ImageFilter.GaussianBlur(28))
        bg = Image.blend(bg, Image.new("RGB", (W, H), (9, 31, 51)), 0.55)
        fg = im.resize((round(im.width * (H - 60) / im.height), H - 60), Image.LANCZOS)
        bg.paste(fg, ((W - fg.width) // 2, 30))
        out = bg
    out.save(f"{OUT}/{og_name(s)}", "JPEG", quality=82, optimize=True, progressive=True)
    n += 1
print(f"{n} share images in public/img/og")
