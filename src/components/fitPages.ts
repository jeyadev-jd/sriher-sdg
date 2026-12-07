/**
 * Lay out report pages at run time. Text keeps the standard size and the main
 * photo keeps full width. Order when a page is too long: drop extra photo rows,
 * drop trailing key-fact items, then scale the main photo row. Text is never cut.
 * sentence still does not fit is the main photo scaled down. data-gap = space left.
 */
export function fitArchivePages(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>(".pg-arch-one, .pg-fit").forEach((pg) => {
    const ph = pg.querySelector<HTMLElement>(".ao-ph");
    const foot = pg.querySelector<HTMLElement>(".pg-foot");
    if (!foot || pg.offsetHeight === 0) return;
    const limit = () => foot.getBoundingClientRect().top - 4;
    const last = () => {
      const kids = [...pg.children].filter((c) => c !== foot && (c as HTMLElement).style.display !== "none") as HTMLElement[];
      return Math.max(...kids.map((k) => k.getBoundingClientRect().bottom));
    };
    const gap = () => limit() - last();
    const rows = ph ? [...ph.querySelectorAll<HTMLElement>(":scope > .ao-row")] : [];
    rows.forEach((r) => { r.style.display = ""; r.style.width = ""; r.style.margin = ""; });
    const lis = [...pg.querySelectorAll<HTMLElement>("li")];
    lis.forEach((li) => (li.style.display = ""));
    const p = [...pg.querySelectorAll<HTMLElement>("p.std, :scope > p")].pop();
    if (p) {
      if (!p.dataset.full) p.dataset.full = p.textContent || "";
      else if (p.textContent !== p.dataset.full) p.textContent = p.dataset.full;
    }
    const textFirst = pg.classList.contains("pg-textfirst");
    for (let i = rows.length - 1; i > (textFirst ? -1 : 0) && gap() < 0; i--) rows[i].style.display = "none";
    for (let i = lis.length - 1; i > 0 && gap() < 0; i--) lis[i].style.display = "none";
    // a hidden photo comes back, scaled to the free space, when that space is large
    const hidden = rows.filter((r) => r.style.display === "none");
    if (hidden.length && gap() > 250) {
      const r = hidden[0];
      r.style.display = "";
      const h = r.getBoundingClientRect().height;
      const over = -gap();
      const pct = Math.floor((100 * (h - over - 8)) / h);
      if (over > 0 && pct >= 45) { r.style.width = `${pct}%`; r.style.margin = "0 auto"; }
      else if (over > 0) r.style.display = "none";
    }
    let w = 100;
    const lead = rows[0];
    while (lead && gap() < 0 && w > 35) { w -= 2; lead.style.width = `${w}%`; lead.style.margin = "0 auto"; }
    if (lead && gap() < 0) lead.style.display = "none";
    const chips = [...pg.querySelectorAll<HTMLElement>(".codes > *")];
    chips.forEach((c) => (c.style.display = ""));
    for (let i = chips.length - 1; i > 2 && gap() < 0; i--) chips[i].style.display = "none";
    const gv = String(Math.round(gap()));
    if (pg.dataset.gap !== gv) pg.dataset.gap = gv;
  });
}
