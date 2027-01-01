"use client";

import Image from "next/image";
import { goTo } from "@/lib/scroll";
import { useCallback, useEffect, useRef, useState } from "react";

/** A jagged line between two points, drawn again and again while the machine turns. */
function bolt(x1: number, y1: number, x2: number, y2: number, jag: number) {
  const steps = 9;
  let d = `M${x1} ${y1}`;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const sway = Math.sin(t * Math.PI) * jag;
    d += `L${(x1 + (x2 - x1) * t + (Math.random() - 0.5) * sway).toFixed(1)} ${(y1 + (y2 - y1) * t + (Math.random() - 0.5) * sway).toFixed(1)}`;
  }
  return `${d}L${x2} ${y2}`;
}

export default function Hero() {
  const main = useRef<SVGPathElement>(null);
  const side = useRef<SVGPathElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const [spinning, setSpinning] = useState(false);

  const spark = useCallback((strong: boolean) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (!strong) return;
      main.current?.setAttribute("d", bolt(656, 305, 701, 305, 26));
      return;
    }
    if (timer.current) clearInterval(timer.current);
    let left = strong ? 34 : 7;
    stage.current?.classList.add("lit");
    if (strong) setSpinning(true);
    timer.current = setInterval(() => {
      const off = Math.random() < 0.25;
      main.current?.setAttribute("d", off ? "" : bolt(656, 305, 701, 305, strong ? 64 : 30));
      side.current?.setAttribute("d", strong && !off ? bolt(706, 318, 690, 350, 24) : "");
      if (--left <= 0) {
        if (timer.current) clearInterval(timer.current);
        main.current?.setAttribute("d", "");
        side.current?.setAttribute("d", "");
        stage.current?.classList.remove("lit");
        setSpinning(false);
      }
    }, 60);
  }, []);

  useEffect(() => {
    const first = setTimeout(() => spark(false), 900);
    return () => {
      clearTimeout(first);
      if (timer.current) clearInterval(timer.current);
    };
  }, [spark]);

  return (
    <section className="hero" data-scroll="leave" aria-label="Introduction">
      <div className="hero-stage" ref={stage}>
        <Image
          src="/opening.jpg"
          alt="Painting of a boy watching a spark jump across an old hand-cranked generator, with lab glass and an early computer around him"
          fill
          priority
          quality={75}
          sizes="(min-width: 900px) 88vw, 150vw"
        />
        <svg viewBox="0 0 1344 756" aria-hidden="true">
          <path ref={side} className="bolt" />
          <path ref={main} className="bolt" />
        </svg>
      </div>
      <div className="hero-text">
        <h1>
          It <em>shocked</em> me.
          <br />
          So I asked why.
        </h1>
        <p>
          I’m Asilbek. I build software that helps people understand each other.
        </p>
      </div>
      <div className="hero-actions">
        <button type="button" className="btn btn-glass" onClick={() => spark(true)} disabled={spinning}>
          <span className="fy">Make a spark</span>
        </button>
        <button type="button" className="cue" onClick={() => goTo("#about")}>
          scroll down
          <svg viewBox="0 0 30 44" aria-hidden="true">
            <path pathLength={1} d="M15 3c-4 9 5 14 1 23-1 4-1 8-1 13M5 29c3 4 7 7 10 11 2-5 6-8 10-11" />
          </svg>
        </button>
        <button type="button" className="btn btn-main" onClick={() => goTo("#work")}>
          <span className="fy">See my work</span>
        </button>
      </div>
    </section>
  );
}
