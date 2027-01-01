"use client";

import { useEffect, useRef } from "react";

const format = (n: number, like: string) => (like.includes(",") ? n.toLocaleString("en-US") : String(n));

function Num({ value }: { value: string }) {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = el.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const end = Number(value.replace(/,/g, ""));
    // Years count from 2000, everything else from zero.
    const from = /^20\d\d$/.test(value) ? 2000 : 0;
    let frame = 0;
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(Math.max(now - start, 0) / 1300, 1);
          node.textContent = format(Math.round(from + (end - from) * (1 - (1 - t) ** 4)), value);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    seen.observe(node);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = value;
    };
  }, [value]);

  return (
    <span className="num" style={{ minWidth: `${value.length * 0.5}em` }} ref={el}>
      {value}
    </span>
  );
}

/** Text in which every number counts up when it comes into view. */
export default function Count({ children }: { children: string }) {
  return children.split(/(\d(?:[\d,]*\d)?)/).map((part, i) => (i % 2 ? <Num key={i} value={part} /> : part));
}
