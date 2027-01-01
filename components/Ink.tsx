/** Hand-drawn details. They draw themselves when their parent gets the class is-in. */

export const Underline = () => (
  <svg className="ink ink-under" viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true">
    <path pathLength={1} d="M4 13C52 6 96 5 148 7c52 2 98 1 148-3-62 6-128 8-196 15" />
  </svg>
);

export const Circle = () => (
  <svg className="ink ink-circle" viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden="true">
    <path pathLength={1} d="M150 7C98-1 34 3 12 20-10 38 18 62 84 66c62 4 112-10 112-32C196 12 128 2 52 9" />
  </svg>
);

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </svg>
);

const seed = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const edge = (s: number, low: number) => {
  let d = `M0 40V${low}`;
  for (let i = 0; i <= 90; i++) d += `L${((i / 90) * 1440).toFixed(0)} ${(low - 9 + Math.sin(i / 7 + s) * 5 + seed(i + s * 100) * 9).toFixed(1)}`;
  return `${d}V40Z`;
};

/** The torn top edge of a sheet of paper. */
export const Torn = ({ n, tone }: { n: number; tone: "night" | "paper" }) => (
  <svg className={`torn torn-${tone}`} viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true">
    <path className="torn-fiber" d={edge(n + 0.4, 21)} />
    <path className="torn-sheet" d={edge(n, 27)} />
  </svg>
);
