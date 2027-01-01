"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Count from "@/components/Count";
import { Underline } from "@/components/Ink";
import { useLanguage } from "@/components/Language";
import type { moments as all } from "@/data/content";
import type { In } from "@/lib/lang";
import { holdScroll } from "@/lib/scroll";

export default function Moments({ moments }: { moments: In<typeof all> }) {
  const { w } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const m = moments[i];
  const step = (n: number) => setI((v) => (v + n + moments.length) % moments.length);

  return (
    <section className="section moments-section" id="moments">
      <div className="wrap">
        <h2 data-in>
          {w.photos.title}
          <Underline />
        </h2>
        <div className="moments">
          {moments.map((p, n) => (
            <figure key={p.src} className="photo" data-in="drop">
              <span className="tape" />
              <button
                type="button"
                aria-label={`${w.photos.open} ${p.text}`}
                onClick={() => {
                  setI(n);
                  dialog.current?.showModal();
                  holdScroll(true);
                }}
              >
                <Image src={p.src} alt={p.text} width={p.w} height={p.h} sizes="(min-width: 900px) 34vw, 100vw" loading="eager" fetchPriority="low" />
              </button>
              <figcaption className="hand">
                <Count>{p.text}</Count>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label={w.photos.one}
        data-lenis-prevent
        onClose={() => holdScroll(false)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="photo viewer-photo" key={m.src}>
          <Image src={m.src} alt={m.text} width={m.w} height={m.h} sizes="100vw" />
          <p className="hand">{m.text}</p>
        </div>
        <div className="viewer-bar">
          <button type="button" className="btn btn-glass" onClick={() => step(-1)}>
            <span className="fy">{w.back}</span>
          </button>
          <button type="button" className="btn btn-glass" onClick={() => step(1)}>
            <span className="fy">{w.next}</span>
          </button>
          <button type="button" className="btn btn-main" onClick={() => dialog.current?.close()}>
            <span className="fy">{w.close}</span>
          </button>
        </div>
      </dialog>
    </section>
  );
}
