"""Publish the LaTeX report PDFs to the site: named PDFs (full book + one per goal),
page images for the in-page flipbook, and src/data/pdfbooks.json."""
import json, os, re, shutil, subprocess, tempfile
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__)) + "/.."
OUT = f"{ROOT}/public/reports"
BOOKS = [  # site year, preview file, label used in file names, site page whose first page is the cover
    (2027, "preview/sriher-sdg-report-2025-26.pdf", "2025-26", "book-print"),
    (2026, "preview/sriher-sdg-report-2026.pdf", "2024-25", "report-print/edition-2026"),
    (2025, "preview/sriher-sdg-report-2025.pdf", "2023-24", "report-print/edition-2025"),
]
SITE = "http://localhost:3000"  # running site, used to print the covers (same design as the Reports page cards)
WIDTH = 1200  # px per page image: sharp at 2x on screen, small enough to load fast

def shrink(path):
    """Re-save a PDF with photos at 170 dpi: about a tenth of the size, same look on screen and print."""
    tmp = path + ".tmp"
    subprocess.run(["gs", "-q", "-dNOPAUSE", "-dBATCH", "-dSAFER", "-sDEVICE=pdfwrite", "-dCompatibilityLevel=1.6",
                    "-dDownsampleColorImages=true", "-dColorImageResolution=170", "-dColorImageDownsampleType=/Bicubic",
                    "-dAutoFilterColorImages=false", "-dColorImageFilter=/DCTEncode", "-dJPEGQ=82",
                    "-dDetectDuplicateImages=true", "-dCompressFonts=true", f"-sOutputFile={tmp}", path], check=True)
    if os.path.getsize(tmp) < os.path.getsize(path):
        os.replace(tmp, path)
    else:
        os.remove(tmp)


def txt(pdf, p):
    return subprocess.run(["pdftotext", "-f", str(p), "-l", str(p), "-layout", pdf, "-"], capture_output=True, text=True).stdout

man = {}
os.makedirs(OUT, exist_ok=True)
work = tempfile.mkdtemp()
for year, src, lab, cover_url in BOOKS:
    src = os.path.join(os.path.dirname(os.path.abspath(__file__)), src)
    # swap page 1 for the site's cover so the PDF, flipbook and card look the same
    printed = f"{work}/{lab}-site.pdf"
    subprocess.run(["google-chrome", "--headless=new", "--disable-gpu", "--no-sandbox", "--no-pdf-header-footer",
                    "--virtual-time-budget=15000", f"--print-to-pdf={printed}", f"{SITE}/{cover_url}"], capture_output=True, check=True)
    subprocess.run(["pdfseparate", "-f", "1", "-l", "1", printed, f"{work}/{lab}-cover.pdf"], check=True)
    subprocess.run(["pdfseparate", "-f", "2", src, f"{work}/{lab}-b-%03d.pdf"], check=True)
    rest = sorted(f for f in os.listdir(work) if f.startswith(f"{lab}-b-"))
    subprocess.run(["pdfunite", f"{work}/{lab}-cover.pdf", *[f"{work}/{f}" for f in rest], f"{work}/{lab}.pdf"], check=True)
    src = f"{work}/{lab}.pdf"
    n = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", src], capture_output=True, text=True).stdout).group(1))
    # goal of each page from its footer; openers (no footer) take the next page's goal
    goal = [None] * (n + 1)
    for p in range(3, n):
        m = re.search(r"^\s*SDG (\d+) ·", txt(src, p).strip().splitlines()[-1] if txt(src, p).strip() else "", re.M)
        goal[p] = int(m.group(1)) if m else None
    for p in range(n - 1, 2, -1):
        if goal[p] is None: goal[p] = goal[p + 1] if p + 1 < n else None
    ranges = {}
    for p in range(3, n):
        if goal[p]: ranges.setdefault(goal[p], [p, p])[1] = p
    full = f"SRIHER-SDG-Impact-Report-{lab}.pdf"
    shutil.copy(src, f"{OUT}/{full}")
    shrink(f"{OUT}/{full}")
    goals = {}
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["pdfseparate", src, f"{td}/p-%d.pdf"], check=True)
        for g, (a, b) in ranges.items():
            name = f"SRIHER-SDG-{g}-Impact-Report-{lab}.pdf"
            parts = [f"{td}/p-1.pdf"] + [f"{td}/p-{p}.pdf" for p in range(a, b + 1)] + [f"{td}/p-{n}.pdf"]
            subprocess.run(["pdfunite", *parts, f"{OUT}/{name}"], check=True)
            shrink(f"{OUT}/{name}")
            goals[g] = {"from": a, "to": b, "pdf": f"/reports/{name}"}
        # page images
        img = f"{OUT}/pages/{lab}"
        shutil.rmtree(img, ignore_errors=True); os.makedirs(img)
        subprocess.run(["pdftoppm", "-r", "230", "-png", src, f"{td}/i"], check=True)
        for f in sorted(os.listdir(td)):
            if f.startswith("i-"):
                k = int(re.search(r"(\d+)", f).group(1))
                im = Image.open(f"{td}/{f}").convert("RGB")
                im = im.resize((WIDTH, round(im.height * WIDTH / im.width)), Image.LANCZOS)
                im.save(f"{img}/{k:03d}.webp", "WEBP", quality=80, method=6)
    # clickable links: page rectangles as percentages of the page, for overlays on the page images
    from pypdf import PdfReader
    links = {}
    for k, pg in enumerate(PdfReader(src).pages, start=1):
        W, H = float(pg.mediabox.width), float(pg.mediabox.height)
        for a in pg.get("/Annots") or []:
            a = a.get_object()
            uri = (a.get("/A") or {}).get("/URI")
            if a.get("/Subtype") != "/Link" or not uri: continue
            x0, y0, x1, y1 = [float(v) for v in a["/Rect"]]
            links.setdefault(str(k), []).append({"u": str(uri), "x": round(min(x0, x1) / W * 100, 2), "y": round((H - max(y0, y1)) / H * 100, 2),
                                                 "w": round(abs(x1 - x0) / W * 100, 2), "h": round(abs(y1 - y0) / H * 100, 2)})
    man[year] = {"links": links, "label": lab, "pages": n, "pdf": f"/reports/{full}", "dir": f"/reports/pages/{lab}", "goals": goals}
    print(year, n, {g: (v["from"], v["to"]) for g, v in goals.items()})
json.dump(man, open(f"{ROOT}/src/data/pdfbooks.json", "w"), indent=1)
