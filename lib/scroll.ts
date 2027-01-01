import type Lenis from "lenis";

let lenis: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  lenis = l;
};

/** Glides to a section, or jumps if smooth scrolling is off. */
export function goTo(hash: string) {
  const el = hash === "#top" ? document.body : document.querySelector<HTMLElement>(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(hash === "#top" ? 0 : el, { duration: 1.3 });
  else el.scrollIntoView();
}

export const holdScroll = (hold: boolean) => (hold ? lenis?.stop() : lenis?.start());
