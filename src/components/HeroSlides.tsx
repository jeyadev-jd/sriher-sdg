"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function HeroSlides({ slides }: { slides: { src: string; caption: string }[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [slides.length, i]);
  return (
    <>
      {slides.map((s, k) => (
        <div key={s.src} className={`slide ${k === i ? "on" : ""}`} aria-hidden={k !== i}>
          <Image src={s.src} alt={s.caption} fill priority={k === 0} sizes="100vw" quality={70} />
        </div>
      ))}
      <p className="cap">{slides[i].caption}</p>
      <div className="dots" role="tablist" aria-label="Hero photos">
        {slides.map((s, k) => (
          <button key={s.src} role="tab" aria-selected={k === i} aria-label={`Photo ${k + 1}`} className={k === i ? "on" : ""} onClick={() => setI(k)} />
        ))}
      </div>
    </>
  );
}
