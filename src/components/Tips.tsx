"use client";

import { useEffect, useRef } from "react";

/** Icon-only controls: show their label in a small tooltip on hover or keyboard focus. */
const SEL = [
  "[data-tip]", ".hdr-brand a", ".menu-btn", ".hdr-book", ".book-fab", ".footer .social a", ".footer .icons a",
  ".bk-top button", ".bk-top a", ".gcar-btn", ".lb-nav", ".lb-x", ".kw-tabs button", ".rh-mini-btn",
].join(",");

export default function Tips() {
  const tip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = tip.current!;
    let cur: HTMLElement | null = null;
    const show = (t: HTMLElement) => {
      const text = t.dataset.tip || t.getAttribute("aria-label") || t.getAttribute("title") || "";
      if (!text || window.matchMedia("(hover: none)").matches) return;
      if (t.hasAttribute("title")) { t.dataset.tip = text; t.removeAttribute("title"); } // no double tooltip
      cur = t;
      el.textContent = text;
      el.style.opacity = "0";
      el.style.display = "block";
      const r = t.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
      const below = r.top < h + 16; // no room above: show it underneath
      const x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8);
      const y = below ? r.bottom + 10 : r.top - h - 10;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.dataset.side = below ? "below" : "above";
      requestAnimationFrame(() => (el.style.opacity = "1"));
    };
    const hide = () => { cur = null; el.style.opacity = "0"; el.style.display = "none"; };
    const over = (e: Event) => {
      const t = (e.target as HTMLElement).closest?.(SEL) as HTMLElement | null;
      if (t && t !== cur) show(t);
      else if (!t && cur) hide();
    };
    document.addEventListener("pointerover", over);
    document.addEventListener("focusin", over);
    document.addEventListener("focusout", hide);
    document.addEventListener("pointerdown", hide);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("focusin", over);
      document.removeEventListener("focusout", hide);
      document.removeEventListener("pointerdown", hide);
      window.removeEventListener("scroll", hide);
    };
  }, []);
  return <div ref={tip} className="tip" role="tooltip" aria-hidden />;
}
