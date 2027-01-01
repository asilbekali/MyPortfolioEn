"use client";

import { useEffect, useRef } from "react";

/** Which side of the page the wire hangs on in each section. */
const ROUTE: [string, "left" | "right"][] = [
  ["about", "left"],
  ["story", "right"],
  ["work", "left"],
  ["record", "right"],
  ["moments", "left"],
  ["contact", "right"],
  // The blog
  ["posts", "left"],
  ["more", "right"],
  // The lab and the bookshelf
  ["lab", "left"],
  ["shelf", "left"],
];

/**
 * A live wire from the generator at the top to the light bulb at the bottom.
 * It is drawn as you scroll, and the bulb lights up when the current arrives.
 */
export default function Wire() {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const head = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let total = 0;
    let steps: { l: number; y: number }[] = [];
    let now = 0;
    let frame = 0;

    const build = () => {
      // The page may already be leaving.
      if (!svg.current || !path.current) return;
      const w = document.documentElement.clientWidth;
      const at = (sel: string) => {
        const r = document.querySelector(sel)?.getBoundingClientRect();
        return r && { x: r.left, y: r.top + window.scrollY, w: r.width, h: r.height };
      };
      const hero = at(".hero");
      const bulb = at(".bulb");
      const stage = document.querySelector<HTMLElement>(".hero-stage");
      if (!bulb) return;

      const inset = Math.max(w - 1288, 0) / 2 + Math.min(Math.max(w * 0.045, 20), 64);
      const gap = Math.min(44, inset * 0.55);
      const turn = w < 700 ? 80 : 130;
      const side = { left: inset - gap, right: w - inset + gap };

      const mid = w / 2 - (w < 700 ? 0 : 70);
      let d: string;
      let x = mid;
      let y: number;
      if (hero && stage) {
        // Out of the base of the generator, one curl beside the words "scroll down", then off the page.
        // Layout positions, because the picture itself moves while you scroll.
        let left = 0;
        let top = 0;
        for (let el: HTMLElement | null = stage; el && !el.classList.contains("hero"); el = el.offsetParent as HTMLElement | null) {
          left += el.offsetLeft;
          top += el.offsetTop;
        }
        // On upright screens the picture is also shifted by a share of its own width.
        left += ((parseFloat(getComputedStyle(stage).translate) || 0) / 100) * stage.offsetWidth;
        const sx = left + stage.offsetWidth * 0.545;
        const sy = top + stage.offsetHeight * 0.84;
        const low = hero.h - (w < 861 ? 96 : 74);
        d = `M${sx} ${sy}C${sx - 30} ${low} ${mid + 120} ${low} ${mid} ${low}c-46 0-46-46 0-46c46 0 46 46 0 60`;
        y = low + 14;
      } else {
        // On other pages it comes out from under the menu, on the right.
        x = side.right;
        y = at(".nav")?.h ?? 72;
        d = `M${x} ${y}`;
      }

      for (const [id, where] of ROUTE) {
        const s = at(`#${id}`);
        if (!s) continue;
        const nx = side[where];
        const top = s.y + (id === "about" ? 30 : 6);
        const dir = Math.sign(nx - x) || 1;
        const m = (x + nx) / 2;
        const wide = Math.abs(nx - x) > 300;
        d += `V${Math.max(top - 110, y)}`;
        if (wide) {
          d += `C${x} ${top - 20} ${m - dir * 140} ${top} ${m} ${top}`;
          d += `c${dir * 46} 0 ${dir * 46} -52 0 -52c${-dir * 46} 0 ${-dir * 46} 52 0 52`;
          d += `C${m + dir * 140} ${top} ${nx} ${top + 20} ${nx} ${top + turn}`;
        } else {
          d += `C${x} ${top} ${nx} ${top} ${nx} ${top + turn}`;
        }
        x = nx;
        y = top + turn;
      }
      const bx = bulb.x + bulb.w / 2;
      const by = bulb.y + 4;
      d += `V${by - 190}C${x} ${by - 60} ${bx} ${by - 150} ${bx} ${by}`;

      svg.current!.setAttribute("height", String(document.querySelector("#page")!.scrollHeight));
      path.current!.setAttribute("d", d);
      total = path.current!.getTotalLength();
      steps = [];
      let deepest = 0;
      for (let l = 0; l <= total; l += 24) {
        deepest = Math.max(deepest, path.current!.getPointAtLength(l).y);
        steps.push({ l, y: deepest });
      }
      steps.push({ l: total, y: by });
      path.current!.style.strokeDasharray = `${total} ${total}`;
      if (still) {
        path.current!.style.strokeDashoffset = "0";
        document.querySelector(".foot")?.classList.add("lit");
      }
    };

    const goal = () => {
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 30;
      if (end) return total;
      const y = window.scrollY + window.innerHeight * 0.62;
      let a = 0;
      let b = steps.length - 1;
      while (a < b) {
        const c = (a + b + 1) >> 1;
        if (steps[c].y <= y) a = c;
        else b = c - 1;
      }
      return Math.max(steps[a]?.l ?? 0, 0);
    };

    const run = () => {
      if (!path.current || !head.current) return;
      const to = goal();
      now += (to - now) * 0.11;
      if (Math.abs(to - now) < 0.5) now = to;
      path.current!.style.strokeDashoffset = String(total - now);
      const p = path.current!.getPointAtLength(now);
      head.current!.style.transform = `translate(${p.x}px, ${p.y}px)`;
      document.querySelector(".foot")?.classList.toggle("lit", now > total - 6);
      frame = now === to ? 0 : requestAnimationFrame(run);
    };
    const wake = () => {
      if (!still) frame ||= requestAnimationFrame(run);
    };

    build();
    wake();
    const resized = new ResizeObserver(() => {
      build();
      wake();
    });
    resized.observe(document.querySelector("#page")!);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      resized.disconnect();
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="wire" aria-hidden="true">
      <svg ref={svg} width="100%" height="0">
        <path ref={path} />
      </svg>
      <div ref={head} className="wire-head" />
    </div>
  );
}
