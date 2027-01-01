"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { setLenis } from "@/lib/scroll";

/**
 * Smooth scrolling and everything that appears on scroll.
 *   data-in        appears when it comes into view ("pop", "drop" and "open" are variations)
 *   data-scroll    gets --p, which goes from 0 to 1 while it crosses the screen
 * People who ask their device for less motion see the page without any of it.
 */
export default function Motion() {
  useEffect(() => {
    const all = document.querySelectorAll<HTMLElement>("[data-in]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      all.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const root = document.documentElement;
    root.classList.add("motion");

    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
    setLenis(lenis);

    const seen = new IntersectionObserver(
      (entries) => {
        let n = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.setProperty("--wait", `${Math.min(n++, 7) * 80}ms`);
          el.classList.add("is-in");
          seen.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    all.forEach((el) => seen.observe(el));

    const moving = [...document.querySelectorAll<HTMLElement>("[data-scroll]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const h = window.innerHeight;
      for (const el of moving) {
        const leave = el.dataset.scroll === "leave";
        // Measure the parent, because the element itself is being moved.
        const r = (leave ? el : el.parentElement!).getBoundingClientRect();
        if (r.bottom < -h || r.top > h * 2) continue;
        const p = leave ? -r.top / r.height : (h - r.top) / (h + r.height);
        el.style.setProperty("--p", Math.min(Math.max(p, 0), 1).toFixed(4));
      }
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // After the first hover, a button also plays its way back.
    const arm = (e: PointerEvent) => (e.target as Element).closest?.(".btn")?.setAttribute("data-armed", "");
    document.addEventListener("pointerover", arm);

    return () => {
      document.removeEventListener("pointerover", arm);
      lenis.destroy();
      setLenis(null);
      seen.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      root.classList.remove("motion");
    };
  }, []);

  return null;
}
