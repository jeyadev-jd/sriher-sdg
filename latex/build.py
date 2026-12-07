#!/usr/bin/env python3
"""Generate SRIHER SDG report PDFs with XeLaTeX.

Usage: build.py <book>   book = cur | 2026 | 2025
Cover and back cover are taken from the existing web PDFs so they stay identical.
"""
import json, os, re, subprocess, sys
from PIL import Image

SITE = os.path.expanduser("~/Documents/sdg/sriher-sdg-next")
HERE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(HERE, "img")
os.makedirs(IMG, exist_ok=True)

content = json.load(open(f"{SITE}/src/data/content.json"))
archive = json.load(open(f"{SITE}/src/data/archive.json"))
GOALS = {g["n"]: g for g in content["goals"]}

# photos left out of the PDFs: unrelated to their highlight (framed collage, bare banner)
PDF_SKIP = {"/img/photos/3-0-x2.webp", "/img/photos/3-1-web2.webp", "/img/photos/17-4-web0.webp"}
# PDF-only key facts for current-year highlights, from the 2027 evidence files
CUR_FACTS = {
    "Free safe drinking water": [
        "RO drinking-water coolers across blocks, hostels and dining areas",
        "Free to students, staff and visitors; never charged",
        "Cleaning chart signed after every cleaning",
        "Policy INF2501: drinking water provided freely through water coolers",
        "Tested by Sri Ramachandra Laboratory Services, 27-29 Oct 2026: satisfactory",
    ],
}
# photos whose top edge carries a half-cut caption line: trim it (pixels, original size)
TOPCROP = {"/img/photos/9-ig-medtech-contest.webp": (0, 24), "/img/photos/9-convocation-2026.webp": (204, 0)}
ABOUT = "This report summarises the evidence Sri Ramachandra Institute of Higher Education and Research (SRIHER), Chennai, submitted to the Times Higher Education (THE) Impact Rankings for the period %s. Each goal chapter opens with the goal's focus and the indicators covered. Every item gives the THE indicator or highlight code, a write-up drawn from the submitted documents, photographs from the same period and, where available, links to evidence or news. Figures are as submitted."
TEXTW = 595.92 - 2 * 54          # text width in pt (54pt side margins)
GAP = 6

def esc(s: str) -> str:
    s = s.replace("\\", r"\textbackslash{}")
    for a, b in [("&", r"\&"), ("%", r"\%"), ("$", r"\$"), ("#", r"\#"), ("_", r"\_"),
                 ("{", r"\{"), ("}", r"\}"), ("~", r"\textasciitilde{}"), ("^", r"\textasciicircum{}")]:
        s = s.replace(a, b)
    s = s.replace("₹", "Rs. ").replace("→", "to").replace("↗", "").replace("≥", ">=").replace("…", "...")
    return s

def jpg(src: str) -> tuple[str, float, int]:
    """webp under public/ -> jpg in img/; returns (path, aspect, pixels)."""
    p = SITE + "/public" + src
    out = os.path.join(IMG, re.sub(r"[^A-Za-z0-9]+", "-", src.strip("/")) + ".jpg")
    im = Image.open(p)
    if src in TOPCROP:
        l, t = TOPCROP[src]
        im = im.crop((l, t, im.width, im.height))
        out = out[:-4] + "-c.jpg"
    w, h = im.size
    if not os.path.exists(out):
        im = im.convert("RGB")
        if w > 1800:
            im = im.resize((1800, round(h * 1800 / w)), Image.LANCZOS)
        im.save(out, quality=90)
    return out, w / h, w * h

def hexc(c: str) -> str:
    return c.lstrip("#").upper()

def photo_rows(srcs: list[str], max_photos: int) -> list[list[tuple[str, float]]]:
    """Choose photos and group them into rows: portraits side by side as a collage."""
    imgs = [jpg(s) for s in srcs]
    imgs = [(p, ar) for p, ar, px in imgs if px >= 200000] or [(p, ar) for p, ar, px in imgs]
    imgs = imgs[:max(max_photos * 2, 4)]
    if not imgs:
        return []
    lead = imgs[0]
    rows = [[lead]]
    rest = imgs[1:]
    if lead[1] < 1.15:  # portrait or square lead: pair it with the next portrait
        mate = next((x for x in rest if x[1] < 1.15), None)
        if mate:
            rows[0].append(mate)
            rest.remove(mate)
    used = len(rows[0])
    while used < max_photos and rest:
        a = rest.pop(0)
        row = [a]
        if used + 1 < max_photos and rest:
            row.append(rest.pop(0))
        rows.append(row)
        used += len(row)
    return rows

def row_tex(row, max_h: float) -> str:
    total = sum(ar for _, ar in row)
    h = (TEXTW - GAP * (len(row) - 1)) / total
    h = min(h, max_h)
    parts = []
    for p, ar in row:
        parts.append(r"\rphoto{%.1fpt}{%.1fpt}{%s}" % (h * ar, h, p))
    return r"\noindent\makebox[\linewidth][c]{" + (r"\hspace{%dpt}" % GAP).join(parts) + "}\\par\\vspace{6pt}", h

def wrap_tex(row, W: float) -> tuple[str, float]:
    """Photo row sized to width W (exact aspect ratio), for the side column."""
    total = sum(ar for _, ar in row)
    h = (W - GAP * (len(row) - 1)) / total
    h = min(h, 420)
    parts = [r"\rphoto{%.1fpt}{%.1fpt}{%s}" % (h * ar, h, p) for p, ar in row]
    return (r"\hspace{%dpt}" % GAP).join(parts), h

def photos_tex(rows, budget: float) -> tuple[str, float]:
    out, used = "", 0.0
    for i, row in enumerate(rows):
        cap = 270 if i == 0 else 170
        t, h = row_tex(row, cap)
        if used + h > budget and i > 0:
            break
        out += t
        used += h + 6
    return out, used

PREAMBLE = r"""
\documentclass[11pt]{article}
\usepackage[a4paper,left=54pt,right=54pt,top=78pt,bottom=74pt,headsep=22pt,footskip=34pt]{geometry}
\usepackage{fontspec}
\setmainfont{PJS}[Path=FONTS/, Extension=.ttf, UprightFont=*-400, BoldFont=*-700, ItalicFont=*-400, BoldItalicFont=*-700]
\newfontfamily\heavy{PJS}[Path=FONTS/, Extension=.ttf, UprightFont=*-800, BoldFont=*-800]
\newfontfamily\semi{PJS}[Path=FONTS/, Extension=.ttf, UprightFont=*-600, BoldFont=*-800]
\newfontfamily\medium{PJS}[Path=FONTS/, Extension=.ttf, UprightFont=*-500, BoldFont=*-700]
\usepackage{xcolor,graphicx,tikz,fancyhdr,needspace,enumitem,pdfpages,eso-pic,calc,wrapstuff}
\usepackage[hidelinks]{hyperref}
\usepackage{microtype}
\definecolor{red}{HTML}{BF2228}
\definecolor{ink}{HTML}{1B2430}
\definecolor{muted}{HTML}{5B6573}
\definecolor{paper}{HTML}{FFF7F5}
\colorlet{gc}{red}
\newcommand\goalname{}
\newcommand\booklabel{BOOKLABEL}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\linespread{1.18}
\raggedbottom
\interlinepenalty=10000 \clubpenalty=10000 \widowpenalty=10000
\tolerance=3000 \emergencystretch=3em \hyphenpenalty=600
\pagecolor{paper}
\newcommand\rphoto[3]{\begin{tikzpicture}\begin{scope}\clip[rounded corners=7pt] (0,0) rectangle (#1,#2);
  \node[anchor=south west,inner sep=0] at (0,0) {\includegraphics[width=#1,height=#2]{#3}};\end{scope}\end{tikzpicture}}
% header and footer
\pagestyle{fancy}\fancyhf{}
\renewcommand{\headrulewidth}{0pt}
\fancyhead[L]{\color{gc}\semi\fontsize{7.5}{9}\selectfont\addfontfeatures{LetterSpace=12}\MakeUppercase{\goalname}}
\fancyhead[R]{\color{muted}\semi\fontsize{7.5}{9}\selectfont\addfontfeatures{LetterSpace=12}\MakeUppercase{\booklabel}}
\fancyfoot[C]{\makebox[\textwidth]{\color{ink}\semi\fontsize{7}{8}\selectfont\addfontfeatures{LetterSpace=8}\MakeUppercase{\goalname}\hspace{8pt}{\color{red}\leaders\hrule height .6pt\hfill}\hspace{8pt}\raisebox{-6pt}{\includegraphics[height=17pt]{EMBLEM}}\hspace{8pt}{\color{muted}\fontsize{8}{9}\selectfont\thepage}}}
\AddToShipoutPictureBG{\ifnum\value{page}>1\AtPageUpperLeft{\color{gc}\rule[-5pt]{\paperwidth}{5pt}}\fi}
\newsavebox\phbox
\newlength\roomleft\newlength\phh
% #1 code, #2 title, #3 photo rows. Scales the photos to the room left on the page,
% or starts a new page when less than 60% of their height would fit.
\newcommand\indblock[3]{\par\penalty-100
  \sbox\phbox{\begin{minipage}[b]{\linewidth}#3\end{minipage}}%
  \setlength\phh{\dimexpr\ht\phbox+\dp\phbox\relax}%
  \ifdim\pagegoal=\maxdimen \setlength\roomleft{\textheight}\else\setlength\roomleft{\dimexpr\pagegoal-\pagetotal\relax}\fi
  \addtolength\roomleft{-110pt}%
  \def\fresh{\newpage\setlength\roomleft{\dimexpr\textheight-110pt\relax}}%
  \ifdim\phh>\roomleft\ifdim\roomleft<0.6\phh\fresh\else\ifdim\roomleft<150pt\fresh\fi\fi\fi
  \indhead{#1}{#2}%
  \ifdim\phh>0pt\ifdim\phh>\roomleft\makebox[\linewidth][c]{\resizebox*{!}{\roomleft}{\usebox\phbox}}\else\usebox\phbox\fi\par\vspace{2pt}\fi}
% #1 code, #2 title, #3 photo, #4 photo height, #5 side (l/r): photo beside the write-up
\newsavebox\txbox\newlength\txh\newlength\phH
% #1 code #2 title #3 photo #4 photo height #5 photo width #6 text: photo and write-up side by side,
% photo resized to the text height so no line drops under the photo. Long text wraps under it instead.
\newcommand\indside[6]{\par\penalty-100
  \sbox\phbox{#3}%
  \sbox\txbox{\parbox[t]{\dimexpr\linewidth-#5-14pt\relax}{\color{ink}\fontsize{10.5}{16}\selectfont #6\par}}%
  \setlength\txh{\dimexpr\ht\txbox+\dp\txbox\relax}%
  \ifdim\txh<\dimexpr#4+70pt\relax
    \setlength\phH{\txh}\ifdim\phH<0.72\dimexpr#4\relax\setlength\phH{0.72\dimexpr#4\relax}\fi
    \sbox\phbox{\resizebox*{!}{\phH}{\usebox\phbox}}%
    \ifdim\wd\phbox>#5 \sbox\phbox{\resizebox{#5}{!}{\usebox\phbox}}\fi
    \ifdim\pagegoal=\maxdimen\setlength\roomleft{\textheight}\else\setlength\roomleft{\dimexpr\pagegoal-\pagetotal-108pt\relax}\fi
    \ifdim\roomleft<\txh\newpage\setlength\roomleft{\dimexpr\textheight-86pt\relax}\fi
    \ifdim\ht\phbox>\roomleft\sbox\phbox{\resizebox*{!}{\roomleft}{\usebox\phbox}}\fi
    \indhead{#1}{#2}%
    \noindent\begin{minipage}[t]{#5}\vspace{0pt}\usebox\phbox\end{minipage}\hspace{14pt}\begin{minipage}[t]{\dimexpr\linewidth-#5-14pt\relax}\vspace{-3pt}\usebox\txbox\end{minipage}\par
  \else
    \indwrap{#1}{#2}{#3}{#4}{l}{\color{ink}\fontsize{10.5}{16}\selectfont #6\par}\wrapstuffclear
  \fi}
% #1 code #2 title #3 photos #4 text: photos full width above the text, sized to fill the page
\newcommand\indgrow[4]{\par\penalty-100
  \sbox\phbox{\begin{minipage}[b]{\linewidth}#3\end{minipage}}%
  \sbox\txbox{\parbox[t]{\linewidth}{\color{ink}\fontsize{10.5}{16}\selectfont #4\par}}%
  \setlength\txh{\dimexpr\ht\txbox+\dp\txbox\relax}%
  \ifdim\pagegoal=\maxdimen\setlength\roomleft{\textheight}\else\setlength\roomleft{\dimexpr\pagegoal-\pagetotal\relax}\fi
  \addtolength\roomleft{-\txh}\addtolength\roomleft{-100pt}%
  \ifdim\roomleft<120pt\newpage\setlength\roomleft{\dimexpr\textheight-\txh-100pt\relax}\fi
  \indhead{#1}{#2}%
  \ifdim\dimexpr\ht\phbox+\dp\phbox\relax>\roomleft\makebox[\linewidth][c]{\resizebox*{!}{\roomleft}{\usebox\phbox}}\else\usebox\phbox\fi\par\nobreak\vspace{8pt}\nobreak
  \usebox\txbox\par}
\newcommand\indwrap[5]{\par\penalty-100
  \ifdim\pagegoal=\maxdimen \setlength\roomleft{\textheight}\else\setlength\roomleft{\dimexpr\pagegoal-\pagetotal\relax}\fi
  \addtolength\roomleft{-96pt}%
  \sbox\phbox{#3}%
  \ifdim\roomleft<#4 \ifdim\roomleft<0.4\dimexpr#4\relax\newpage\setlength\roomleft{#4}\fi\fi
  \indhead{#1}{#2}%
  \begin{wrapstuff}[#5,hsep=14pt,vsep=6pt]\ifdim\roomleft<#4 \resizebox*{!}{\roomleft}{\usebox\phbox}\else\usebox\phbox\fi\end{wrapstuff}}
% chapter-end gallery: fills the space left on the last page of a goal
\newcommand\gallery[2]{\par\penalty-100
  \ifdim\pagegoal=\maxdimen \setlength\roomleft{0pt}\else\setlength\roomleft{\dimexpr\pagegoal-\pagetotal-46pt\relax}\fi
  \ifdim\roomleft>110pt
    \sbox\phbox{\begin{minipage}[b]{\linewidth}#2\end{minipage}}%
    \vspace{10pt}{\color{gc}\semi\fontsize{7.5}{9}\selectfont\addfontfeatures{LetterSpace=12}\MakeUppercase{#1}\par}\vspace{6pt}
    \ifdim\dimexpr\ht\phbox+\dp\phbox\relax>\roomleft\makebox[\linewidth][c]{\resizebox*{!}{\roomleft}{\usebox\phbox}}\else\usebox\phbox\fi\par
  \fi}
\newcommand\glance[2]{\par\penalty-100
  \ifdim\pagegoal=\maxdimen \setlength\roomleft{0pt}\else\setlength\roomleft{\dimexpr\pagegoal-\pagetotal\relax}\fi
  \ifdim\roomleft>#1\vspace{14pt}\begin{tikzpicture}\node[fill=gc!10,draw=gc!40,rounded corners=8pt,inner sep=12pt,text width=\linewidth-24pt]{#2};\end{tikzpicture}\par\fi}
\newcommand\itemhead[2]{{\setlength{\fboxsep}{3pt}\colorbox{gc}{\color{white}\semi\fontsize{7.5}{9}\selectfont\addfontfeatures{LetterSpace=10}\,#1\,}}\par\vspace{5pt}
  {\color{ink}\heavy\fontsize{15}{18}\selectfont #2\par}\nobreak\vspace{8pt}\nobreak}
\newcommand\indhead[2]{\drawsep\vspace{2pt}%
  {\setlength{\fboxsep}{3pt}\colorbox{gc}{\color{white}\semi\fontsize{7.5}{9}\selectfont\addfontfeatures{LetterSpace=10}\,#1\,}}\par\vspace{5pt}
  {\color{ink}\heavy\fontsize{15}{18}\selectfont #2\par}\nobreak\vspace{8pt}\nobreak}
\newcommand\facts[1]{\nobreak\vspace{6pt}\nobreak\begin{tikzpicture}\node[fill=gc!9,draw=gc!35,rounded corners=6pt,inner sep=9pt,text width=\linewidth-18pt]{%
  {\color{gc}\semi\fontsize{7.5}{9}\selectfont\addfontfeatures{LetterSpace=10}KEY FACTS}\par\vspace{3pt}
  \begin{itemize}[leftmargin=12pt,itemsep=1pt,topsep=0pt,label={\color{gc}\textbullet}]\fontsize{9.5}{13}\selectfont #1\end{itemize}};\end{tikzpicture}\par}
\newcommand\chip[2]{\href{#2}{\setlength{\fboxsep}{2.5pt}\colorbox{gc!12}{\color{gc}\semi\fontsize{7.5}{9}\selectfont #1}}\hspace{4pt}}
\newcommand\sepbox{\vbox to 22pt{\vss\hbox to\linewidth{\color{gc!30}\leaders\hrule height .6pt\hfill}\vss}}
\newif\ifsepnext\newcommand\sep{\sepnexttrue}
\newcommand\drawsep{\ifsepnext\par\penalty-100\ifdim\pagetotal>30pt\vspace{12pt}{\color{gc!30}\rule{\linewidth}{.6pt}}\par\vspace{8pt}\fi\fi\sepnextfalse}
\begin{document}
"""

def opener(g: dict, lead: str, items: list[tuple[str, str]], label: str) -> str:
    n = g["n"]
    icon = jpg(g["icon"])[0]
    rows = "".join(r"\item[\color{white}\semi %s] %s\dotfill\pageref{%s}" % (esc(c), esc(t), k) for c, t, k in items)
    return r"""
\clearpage
\colorlet{gc}{G%(n)d}\renewcommand\goalname{SDG %(n)d \textperiodcentered\ %(name)s}
\thispagestyle{empty}
\AddToShipoutPictureBG*{\color{G%(n)d}\rule{\paperwidth}{\paperheight}}
\begin{tikzpicture}[remember picture,overlay]
  \node[anchor=north east,inner sep=0] at ([xshift=-54pt,yshift=-60pt]current page.north east) {\includegraphics[width=86pt]{%(icon)s}};
  \node[anchor=north west,inner sep=0,text=white,opacity=.16] at ([xshift=30pt,yshift=-20pt]current page.north west) {\heavy\fontsize{300}{300}\selectfont %(n)d};
\end{tikzpicture}
\vspace*{150pt}
{\color{white}\semi\fontsize{9}{11}\selectfont\addfontfeatures{LetterSpace=14}%(label)s\par\vspace{8pt}
\heavy\fontsize{40}{44}\selectfont SDG %(n)d\par\vspace{4pt}\fontsize{26}{31}\selectfont %(name)s\par\vspace{16pt}
\medium\fontsize{11.5}{17}\selectfont %(lead)s\par\vspace{24pt}
{\color{white}\rule{60pt}{2pt}}\par\vspace{12pt}
\begin{itemize}[leftmargin=48pt,itemsep=%(sep)s,labelwidth=40pt,align=left]\fontsize{%(fs)s}{%(ls)s}\selectfont %(rows)s\end{itemize}}
\clearpage
""" % dict(n=n, name=esc(g["name"]), icon=icon, lead=esc(lead), rows=rows, label=esc(label), sep="1pt" if len(items) > 10 else "5pt", fs="9" if len(items) > 10 else "10", ls="11.5" if len(items) > 10 else "13")

BACK = r"""
\clearpage\thispagestyle{empty}
\AddToShipoutPictureBG*{\color[HTML]{081F33}\rule{\paperwidth}{\paperheight}}
\vspace*{\fill}
\begin{center}
\parbox[c]{250pt}{\includegraphics[width=250pt]{%(logo)s}}\hspace{18pt}\parbox[c]{1pt}{\color{white}\rule{.8pt}{68pt}}\hspace{18pt}\parbox[c]{62pt}{\includegraphics[height=62pt]{%(wheel)s}}\hspace{10pt}\parbox[c]{100pt}{\color{white}\heavy\fontsize{10}{12}\selectfont\raggedright SUSTAINABLE\\ DEVELOPMENT\\ GOALS}
\par\vspace{70pt}
{\color{white}\heavy\fontsize{26}{34}\selectfont \textquotedblleft %(slogan)s\textquotedblright\par\vspace{18pt}}
{\color{white}\medium\fontsize{11}{15}\selectfont\addfontfeatures{LetterSpace=10}\MakeUppercase{%(label)s}\par\vspace{40pt}}
{\color{white}\semi\fontsize{10}{12}\selectfont\href{https://sriramachandra.edu/}{sriramachandra.edu}\par}
\end{center}
\vspace*{\fill}
"""
SLOGAN = {
    "cur": "Leave no one behind.",
    "2026": "Healthy people, healthy planet.",
    "2025": "Small actions, lasting change.",
}


SEPH = 22.0       # separator box height
TXT = r"{\color{ink}\fontsize{10.5}{16}\selectfont %s\par}"

def _tail(points, links):
    t = ""
    if points:
        t += r"\facts{%s}" % "".join(r"\item %s" % esc(p) for p in points)
    if links:
        t += r"\par\vspace{7pt}" + "".join(r"\chip{%s}{%s}" % (c if c.startswith("News") else "Evidence " + esc(c), u.replace("%", r"\%").replace("#", r"\#")) for c, u in links) + r"\par"
    return t

def _photo(row, h):
    return r"\mbox{" + (r"\hspace{%dpt}" % GAP).join(r"\rphoto{%.1fpt}{%.1fpt}{%s}" % (h * ar, h, p) for p, ar in row) + "}"

def variants(code, title, text, photos, points, links, maxp):
    """Every layout of one item: dict(kind, tex(h), h0, hmax, used, W)."""
    head = r"\itemhead{%s}{%s}" % (esc(code.upper()), esc(title))
    body = TXT % esc(text)
    tail = _tail(points, links)
    rows = photo_rows(photos, maxp)
    if not rows:
        return [dict(kind="none", make=lambda h: head + body + tail, h=0, hmax=0, used=[], W=0)]
    out = []
    row = rows[0]
    sar = sum(ar for _, ar in row)
    # photo beside the text, several widths
    for fr in (0.32, 0.38, 0.44, 0.50, 0.56):
        W = fr * TEXTW
        h = (W - GAP * (len(row) - 1)) / sar
        if h > 360 or h < 100:
            continue
        cw = TEXTW - W - 14
        mk = (lambda h, W=W, cw=cw, row=row: head + r"\noindent\begin{minipage}[t]{%.1fpt}\vspace{0pt}%s\end{minipage}\hspace{14pt}\begin{minipage}[t]{%.1fpt}\vspace{-3pt}%s\end{minipage}\par" % (W, _photo(row, h), cw, body) + tail)
        out.append(dict(kind="side", make=mk, h=h, hmax=h, used=[p for p, _ in row], W=W, cw=cw))
        # photo beside the text, text running on under it
        mk2 = (lambda h, W=W, row=row: head + r"\begin{wrapstuff}[l,hsep=14pt,vsep=6pt]%s\end{wrapstuff}" % _photo(row, h) + body + r"\wrapstuffclear" + tail)
        out.append(dict(kind="wrap", make=mk2, h=h, hmax=h, used=[p for p, _ in row], W=W, cw=cw))
    # photos full width above the text; height adjustable up to the width limit
    imgs = [x for r in rows for x in r][:2]
    sa = sum(ar for _, ar in imgs)
    hw = (TEXTW - GAP * (len(imgs) - 1)) / sa
    for cap in (160, 200, 240, 290):
        h = min(cap, hw)
        mk3 = (lambda h, imgs=imgs: head + r"\noindent\makebox[\linewidth][c]{%s}\par\vspace{8pt}" % _photo(imgs, h) + body + tail)
        out.append(dict(kind="top", make=mk3, h=h, hmax=min(hw, 400), used=[p for p, _ in imgs], W=TEXTW, sa=sa))
        if h >= hw:
            break
    return out

def measure(prelude, boxes):
    doc = prelude + "".join(r"\setbox0\vbox{\hsize\textwidth\linewidth\textwidth %s}\typeout{MEAS %d \the\dimexpr\ht0+\dp0\relax}" % (b, i) + "\n" for i, b in enumerate(boxes)) + "\\end{document}\n"
    p = os.path.join(HERE, "measure.tex")
    open(p, "w").write(doc)
    r = subprocess.run(["xelatex", "-interaction=nonstopmode", "-halt-on-error", p], cwd=HERE, capture_output=True, text=True)
    vals = {int(a): float(b) for a, b in re.findall(r"MEAS (\d+) ([\d.]+)pt", open(p[:-4] + ".log", errors="ignore").read())}
    if len(vals) != len(boxes):
        print(r.stdout[-2500:]); sys.exit(1)
    return [vals[i] for i in range(len(boxes))]

PRELUDE = None
PAGE_H = None

def pack_chapter(n, lead, its, maxp):
    import itertools
    V = [variants(*it, maxp) for it in its]
    boxes = [v["make"](v["h"]) for vs in V for v in vs]
    # text-only heights in the side column, to judge blank space beside photos
    tboxes = [r"\parbox[t]{%.1fpt}{%s}" % (v["cw"], TXT % esc(it[2])) for it, vs in zip(its, V) for v in vs if v["kind"] in ("side", "wrap")]
    hs = measure(PRELUDE + r"\colorlet{gc}{G%d}" % n + "\n", boxes + tboxes)
    k = 0
    for vs in V:
        for v in vs:
            v["H"] = hs[k]; k += 1
    for vs in V:
        for v in vs:
            if v["kind"] in ("side", "wrap"):
                v["T"] = hs[k]; k += 1
    for vs in V:
        for v in vs:
            pen = 0.0
            if v["kind"] == "side":
                d = v["h"] - v["T"]
                if d > 18: pen += (d - 18) ** 2 * 0.8           # blank beside the text
                if d < -18: pen += (-d - 18) ** 2 * 4           # blank under the photo
            elif v["kind"] == "wrap":
                tail = v["T"] - v["h"]
                if tail < 110: pen += 1e6                       # would leave 1-2 lines under the photo
            elif v["kind"] == "top":
                pen += 400
                wr = v["h"] * v["sa"] / TEXTW
                if wr < 0.8: pen += (0.8 - wr) * 6000            # narrow photo centred with blank sides
                if wr < 0.62: pen += 1e6
            if v["kind"] != "none" and v["h"] < 130:
                pen += (130 - v["h"]) ** 2 * 0.6                # keep photos clearly visible
            v["pen"] = pen
    for i, vs in enumerate(V):  # keep the useful options only
        vs.sort(key=lambda v: v["pen"])
        V[i] = [v for v in vs if v["pen"] < 1e5][:7] or vs[:1]
    N = len(its)
    extra_ph = []
    def page_cost(i, j, last):
        room = PAGE_H - SEPH * (j - i - 1)
        best = None
        for combo in itertools.product(*V[i:j]):
            tot = sum(v["H"] for v in combo)
            if tot > room:
                continue
            slack = room - tot
            absorb = sum(v["hmax"] - v["h"] for v in combo if v["kind"] == "top")
            left = max(0.0, slack - absorb)
            if last:
                lc = 0 if (left < 12 or left > 120) else (left - 12) ** 2
            else:
                lc = left ** 2 * 3
            c = lc + sum(v["pen"] for v in combo)
            if best is None or c < best[0]:
                best = (c, combo, slack)
        return best
    INF = float("inf")
    best = [INF] * (N + 1); ch = [None] * (N + 1); best[N] = 0
    for i in range(N - 1, -1, -1):
        for j in range(i + 1, min(N, i + 6) + 1):
            r = page_cost(i, j, j == N)
            if r is None:
                if j == i + 1:  # taller than a page: shrink nothing, accept overflow
                    combo = (min(V[i], key=lambda v: v["H"]),)
                    if best[j] + 1e7 < best[i]:
                        best[i] = best[j] + 1e7; ch[i] = (j, combo, 0)
                break
            if r[0] + best[j] < best[i]:
                best[i] = r[0] + best[j]; ch[i] = (j, r[1], r[2])
    out, used, i = "", set(), 0
    while i < N:
        j, combo, slack = ch[i]
        tops = [v for v in combo if v["kind"] == "top"]
        give = {}
        rest = slack
        for v in tops:
            g = min(v["hmax"] - v["h"], rest / max(1, len(tops)))
            give[id(v)] = g
        rest = slack - sum(give.values())
        for m, v in enumerate(combo):
            used.update(v["used"])
            if m:
                out += r"\par\nointerlineskip\sepbox" + "\n"
            h = v["h"] + give.get(id(v), 0)
            out += r"\par\nointerlineskip\vbox{\phantomsection\label{i%d-%d}%s}" % (n, i + m, v["make"](h)) + "\n"
        i = j
        if i < N:
            # spread any small remainder between the items, never as a block at the bottom
            out += r"\vfill\newpage" + "\n" if rest > 30 or len(combo) == 1 else "\\newpage\n"
    last_left = rest
    for it in its:
        for src in it[3]:
            p, ar, px = jpg(src)
            if p not in used and px >= 250000 and p not in [e[0] for e in extra_ph]:
                extra_ph.append((p, ar))
    A = last_left - 30
    if A > 110 and extra_ph:
        # try several row groupings; keep the one that fills the space best
        best_g = None
        for t in (1.0, 1.3, 1.6, 2.0, 2.5, 3.0, 3.6):
            rows, cur = [], []
            for e in extra_ph[:12]:
                cur.append(e)
                if sum(a for _, a in cur) >= t:
                    rows.append(cur); cur = []
            if cur:
                rows.append(cur)
            hs = [min((TEXTW - GAP * (len(r) - 1)) / sum(a for _, a in r), 330) for r in rows]
            kk, tot = 0, 0.0
            while kk < len(rows) and tot + hs[kk] + 6 <= A:
                tot += hs[kk] + 6; kk += 1
            if kk and (best_g is None or tot > best_g[0]):
                best_g = (tot, rows, hs, kk)
        if best_g is None:
            rows = [[extra_ph[0]]]; hs = [A - 6]; kk = 1; tot = A
        else:
            tot, rows, hs, kk = best_g
        scale = 1.0
        body = "".join(r"\noindent\makebox[\linewidth][c]{%s}\par\vspace{6pt}" % _photo(r, hh * scale) for r, hh in zip(rows[:kk], hs[:kk]))
        out += r"\par\vspace{10pt}{\color{gc}\semi\fontsize{7.5}{9}\selectfont\addfontfeatures{LetterSpace=12}MORE FROM SDG %d\par}\vspace{8pt}%s" % (n, body) + "\n"
    elif A > 110:
        items_tex = r"\begin{itemize}[leftmargin=10pt,itemsep=0pt,topsep=2pt,label={\color{gc}\textbullet}]\fontsize{9}{13}\selectfont " + "".join(r"\item %s \textperiodcentered\ %s" % (esc(c.split(" ", 1)[1]), esc(t)) for c, t, *_r in its) + r"\end{itemize}"
        body = r"{\color{gc}\semi\fontsize{7.5}{9}\selectfont\addfontfeatures{LetterSpace=12}SDG %d AT A GLANCE}\par\vspace{4pt}{\color{ink}\fontsize{10}{14}\selectfont %s\par}\vspace{4pt}%s" % (n, esc(lead), items_tex)
        out += r"\par\vspace{14pt}\begin{tikzpicture}\node[fill=gc!10,draw=gc!40,rounded corners=8pt,inner sep=12pt,text width=\linewidth-24pt]{%s};\end{tikzpicture}\par" % body + "\n"
    return out

GROW = set()
EXTRA = {}
HASPH = set()

_HC = {}
def dhash(src):
    """Perceptual hash so the same photo is caught even when resized or re-encoded."""
    if src not in _HC:
        from PIL import Image
        im = Image.open(SITE + "/public" + src).convert("L").resize((9, 8))
        px = list(im.getdata())
        _HC[src] = sum(1 << i for i in range(64) if px[(i // 8) * 9 + i % 8] > px[(i // 8) * 9 + i % 8 + 1])
    return _HC[src]

def newer_hashes(book):
    """Hashes of photos in newer books: older books leave these out."""
    srcs = []
    if book != "cur":
        srcs += [p["src"] for g in content["goals"] for s in g["sections"] for p in s["photos"]]
    if book == "2025":
        srcs += [p for r in archive["reports"]["2026"].values() for it in r["items"] for p in it["photos"]]
    return [dhash(p) for p in srcs]

def blurb(t, n=125):
    """First sentence, or the text cut at a word boundary, ending cleanly."""
    t = re.sub(r"^Under SDG \d+ \([^)]*\),\s*SRIHER\s+", "", t)
    t = re.sub(r"^[Ii]s (\w+ing)\b", r"\1", t)
    t = t[:1].upper() + t[1:]
    m = re.match(r"(.{40,%d}?[.;:])\s" % n, t + " ")
    if m:
        return m.group(1).rstrip(";:") + ("" if m.group(1).endswith(".") else ".")
    if len(t) <= n:
        return t
    return t[:n].rsplit(" ", 1)[0].rstrip(",;:") + "…"

def build(book: str):
    if book == "cur":
        src_pdf = f"{SITE}/public/sriher-sdg-report-2025-26.pdf"
        label, period = "Impact Report 2025–26", content["period"]
        goals = [(n, GOALS[n]["intro"], [(f"Highlight {i+1:02d}", s["title"], s["brief"], [p["src"] for p in s["photos"] if p["src"] not in PDF_SKIP], CUR_FACTS.get(s["title"], []), [(e["code"], e["url"]) for e in s["evidence"]]) for i, s in enumerate(GOALS[n]["sections"])]) for n in GOALS]
        maxp = 3
    else:
        y = book
        src_pdf = f"{SITE}/public/reports/sriher-sdg-report-{y}.pdf"
        per = next(x["period"] for x in archive["years"] if str(x["year"]) == y)
        a, b = re.findall(r"\d{4}", per)
        label, period = f"Impact Report {a}–{b[2:]}", per
        NEWER = newer_hashes(y)
        goals = []
        for gn, r in archive["reports"][y].items():
            its = [(f"Indicator {it['code']}", it["title"], it["text"], [p for p in it["photos"] if not any(bin(dhash(p) ^ h).count("1") <= 6 for h in NEWER)], it.get("points") or [],
                    [(f"News \\textperiodcentered\\ {s.get('date','')[:10]}", s["url"]) for s in (it.get("sources") or [])]) for it in r["items"]]
            goals.append((int(gn), r["lead"], its))
        maxp = 2
    pages = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", src_pdf], capture_output=True, text=True).stdout).group(1))
    tex = PREAMBLE.replace("FONTS", HERE + "/fonts").replace("BOOKLABEL", label).replace("EMBLEM", SITE + "/public/img/sriher-emblem-hd.png")
    global PRELUDE
    tex = tex.replace(r"\begin{document}", "".join(r"\definecolor{G%d}{HTML}{%s}" % (n, hexc(GOALS[n]["color"])) + "\n" for n in GOALS) + r"\begin{document}")
    PRELUDE = tex
    global PAGE_H
    PAGE_H = 686.0
    tex += r"\includepdf[pages=1]{%s}" % src_pdf + "\n"
    # contents
    tex += r"""\renewcommand\goalname{Contents}\colorlet{gc}{red}
{\color{ink}\heavy\fontsize{36}{40}\selectfont %d goals, one campus.\par}
\vspace{26pt}
""" % (len(goals),)
    for n, lead, _ in goals:
        g = GOALS[n]
        tex += r"""\noindent\parbox[c]{54pt}{\includegraphics[width=54pt]{%s}}\hspace{16pt}\parbox[c]{\dimexpr\linewidth-120pt\relax}{{\color{ink}\heavy\fontsize{17}{21}\selectfont %s\par}\vspace{3pt}{\color{muted}\fontsize{10.5}{14.5}\selectfont %s\par}}\hfill\parbox[c]{30pt}{\raggedleft\color{G%d}\heavy\fontsize{18}{18}\selectfont\pageref{g%d}}\par\vspace{14pt plus 1fill}
""" % (jpg(g["icon"])[0], esc(g["name"]), esc(blurb(lead)), n, n)
    for n, lead, its in goals:
        g = GOALS[n]
        keys = [(c.split(" ", 1)[1], t, f"i{n}-{k}") for k, (c, t, *_r) in enumerate(its)]
        tex += opener(g, lead if book != "cur" else g["intro"], keys, label.replace(r"\textperiodcentered\ ", "· ").upper()).replace(r"\clearpage" + "\n\\colorlet", r"\clearpage\label{g%d}" % n + "\n\\colorlet", 1)
        tex += r"\label{g%d}" % n if False else ""
        tex += pack_chapter(n, lead, its, maxp)
    tex += BACK % dict(logo=SITE + "/public/img/sriher-logo-hd-white.png", wheel=SITE + "/public/img/sdg-wheel.png", slogan=SLOGAN[book], label=label)
    tex += "\n\\end{document}\n"
    # opener label fix: place label on opener page
    tex = re.sub(r"\\clearpage\n\\colorlet\{gc\}\{G(\d+)\}", lambda m: "\\clearpage\n\\phantomsection\\label{g%s}\\colorlet{gc}{G%s}" % (m.group(1), m.group(1)), tex)
    out = os.path.join(HERE, f"book-{book}.tex")
    open(out, "w").write(tex)
    for _ in range(2):
        r = subprocess.run(["xelatex", "-interaction=nonstopmode", "-halt-on-error", out], cwd=HERE, capture_output=True, text=True)
    if r.returncode:
        print(r.stdout[-3000:])
        sys.exit(1)
    print("ok", out.replace(".tex", ".pdf"))

def gap_pages(book):
    out = subprocess.run([sys.executable, os.path.join(HERE, "gaps.py"), book, "8"], cwd=HERE, capture_output=True, text=True).stdout
    return [p for p, g in eval(out.split(":", 1)[1])]

def page_info(b):
    aux = open(os.path.join(HERE, f"book-{b}.aux")).read()
    lab = {m[0]: int(m[1]) for m in re.findall(r"newlabel\{(i\d+-\d+)\}\{\{[^}]*\}\{(\d+)\}", aux)}
    out = subprocess.run([sys.executable, os.path.join(HERE, "gaps.py"), b, "-1"], cwd=HERE, capture_output=True, text=True).stdout
    gaps = dict(eval(out.split(":", 1)[1]))
    return lab, gaps

if __name__ == "__main__":
    build(sys.argv[1])
