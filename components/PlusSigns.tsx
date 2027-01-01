"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/Language";
import { plural } from "@/lib/lang";

const BOX = 56;
const COLS = 13;
const TOP = 140;
const ROWS = 6;
const cells = Array.from({ length: COLS }, (_, n) => n);

type Line = { x1: number; y1: number; x2: number; y2: number };
const down = (c: number): Line => ({ x1: (c + 0.5) * BOX, y1: TOP + 11, x2: (c + 0.5) * BOX, y2: TOP + BOX - 11 });
const across = (c: number): Line => ({ x1: c * BOX + 11, y1: TOP + BOX / 2, x2: (c + 1) * BOX - 11, y2: TOP + BOX / 2 });

const ways = {
  slow: cells.filter((c) => c % 2 === 0).flatMap((c) => [across(c), down(c)]),
  mine: [{ x1: 4, y1: TOP + BOX / 2, x2: COLS * BOX - 4, y2: TOP + BOX / 2 }, ...cells.map(down)],
};
type Way = keyof typeof ways;

/** The kindergarten trick: 14 lines make 7 plus signs one by one, or 13 with one long line. */
export default function PlusSigns({ active }: { active: boolean }) {
  const { lang, w } = useLanguage();
  const [way, setWay] = useState<Way>("mine");
  const [drawn, setDrawn] = useState(ways.mine.length);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const draw = useCallback((w: Way) => {
    if (timer.current) clearInterval(timer.current);
    setWay(w);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setDrawn(ways[w].length);
    setDrawn(0);
    let n = 0;
    timer.current = setInterval(() => {
      setDrawn(++n);
      if (n >= ways[w].length && timer.current) clearInterval(timer.current);
    }, 200);
  }, []);

  useEffect(() => {
    if (!active) return;
    const wait = setTimeout(() => draw("mine"), 500);
    return () => {
      clearTimeout(wait);
      if (timer.current) clearInterval(timer.current);
    };
  }, [active, draw]);

  const signs = way === "slow" ? Math.floor(drawn / 2) : Math.max(drawn - 1, 0);

  return (
    <div className="plus">
      <svg viewBox={`0 0 ${COLS * BOX} ${BOX * ROWS}`} role="img" aria-label={w.plus.label}>
        <g className="plus-grid">
          {Array.from({ length: COLS + 1 }, (_, n) => (
            <path key={`v${n}`} d={`M${n * BOX} 0V${BOX * ROWS}`} />
          ))}
          {Array.from({ length: ROWS }, (_, n) => (
            <path key={`h${n}`} d={`M0 ${n * BOX + 28}H${COLS * BOX}`} />
          ))}
        </g>
        {ways[way].slice(0, drawn).map((l, n) => (
          <line key={`${way}${n}`} {...l} pathLength={1} className="stroke" />
        ))}
      </svg>
      <div className="plus-bar">
        <p>
          <b>{drawn}</b> {plural(lang, drawn, w.plus.lines)}, <b>{signs}</b> {plural(lang, signs, w.plus.signs)}
        </p>
        <div>
          <button type="button" className="chip" aria-pressed={way === "slow"} onClick={() => draw("slow")}>
            {w.plus.slow}
          </button>
          <button type="button" className="chip" aria-pressed={way === "mine"} onClick={() => draw("mine")}>
            {w.plus.mine}
          </button>
        </div>
      </div>
    </div>
  );
}
