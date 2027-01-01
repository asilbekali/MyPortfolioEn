"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/Language";

/** The same number as PART in lib/library.ts. */
const PART = 80;
const WIDE = "(min-width: 820px)";

type Props = { id: string; own: string[]; full?: { v: string; total: number }; start?: number };

/** An open book. Two pages on a wide screen, one on a phone, and a sheet that really turns. */
export default function Reader({ id, own, full, start = 1 }: Props) {
  const { w } = useLanguage();
  const total = full ? full.total : own.length;
  const [at, setAt] = useState(Math.min(Math.max(start, 1), total) - 1);
  const [wide, setWide] = useState(true);
  const [turn, setTurn] = useState<{ from: number; to: number } | null>(null);
  const [parts, setParts] = useState<Record<number, string[] | "failed">>({});
  const asked = useRef(new Set<number>());
  const touch = useRef(0);

  useEffect(() => {
    const m = window.matchMedia(WIDE);
    const on = () => setWide(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);

  const load = useCallback(
    async (part: number) => {
      if (!full || part < 0 || part * PART >= full.total || asked.current.has(part)) return;
      asked.current.add(part);
      const pages = await fetch(`/api/book?id=${encodeURIComponent(id)}&v=${full.v}&part=${part}`)
        .then(async (r) => (r.ok ? ((await r.json()) as { pages: string[] }).pages : ("failed" as const)))
        .catch(() => "failed" as const);
      if (pages === "failed") asked.current.delete(part);
      setParts((p) => ({ ...p, [part]: pages }));
    },
    [id, full],
  );

  useEffect(() => {
    // This part, and the next one a little before it is needed.
    void Promise.resolve().then(() => {
      load(Math.floor(at / PART));
      load(Math.floor((at + 6) / PART));
      load(Math.floor((at - 4) / PART));
    });
  }, [at, load]);

  const step = wide ? 2 : 1;
  const left = wide ? at - (at % 2) : at;
  const canBack = left > 0;
  const canNext = left + step < total;

  const go = (to: number) => {
    if (turn || to === left || to < 0 || to >= total) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setTurn({ from: left, to });
    setAt(to);
  };
  const next = () => canNext && go(left + step);
  const back = () => canBack && go(Math.max(left - step, 0));

  const page = (n: number, side: "l" | "r") => {
    if (n >= total || n < 0) return <div className={`page page-${side}`} />;
    const part = full ? parts[Math.floor(n / PART)] : own;
    const text = part === "failed" ? w.books.failed : part?.[full ? n % PART : n];
    return (
      <div className={`page page-${side}`}>
        {text === undefined ? (
          <div className="page-wait" aria-label={w.books.loading} />
        ) : (
          <div className={text.length < 320 ? "page-few" : undefined}>
            {text.split(/\n\n+/).map((p, i) => (
              // A short line without a full stop is a heading.
              <p key={i} className={p.length < 60 && !/[.,;:!?”"»]$/.test(p) ? "page-h" : undefined}>
                {p}
              </p>
            ))}
          </div>
        )}
        <span className="page-n">{n + 1}</span>
      </div>
    );
  };

  // Going back is the same sheet, turning the other way.
  const forward = turn && turn.to > turn.from;
  const low = turn ? Math.min(turn.from, turn.to) : 0;
  const high = turn ? Math.max(turn.from, turn.to) : 0;

  return (
    <div
      className="reader"
      role="group"
      aria-label={w.books.reading}
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).matches("input")) return;
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") back();
      }}
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(d) > 55) (d < 0 ? next : back)();
      }}
    >
      <div className="sheets">
        {wide ? (
          <>
            {page(turn && forward ? turn.from : left, "l")}
            {page(turn && !forward ? turn.from + 1 : left + 1, "r")}
          </>
        ) : (
          page(turn && !forward ? turn.from : left, "r")
        )}
        {turn && (
          <div className={`leaf-sheet ${forward ? "" : "leaf-back"}`} onAnimationEnd={(e) => e.target === e.currentTarget && setTurn(null)}>
            <div>{page(wide ? low + 1 : low, "r")}</div>
            <div>{wide ? page(high, "l") : <div className="page page-l" />}</div>
          </div>
        )}
      </div>
      <div className="reader-bar">
        <button type="button" className="btn btn-line" onClick={back} disabled={!canBack}>
          <span className="fy">{w.back}</span>
        </button>
        <label>
          <span>{w.books.page}</span>
          <input
            key={left}
            type="number"
            min={1}
            max={total}
            defaultValue={left + 1}
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
            onBlur={(e) => {
              const n = Math.min(Math.max(Number(e.target.value) || 1, 1), total) - 1;
              go(wide ? n - (n % 2) : n);
            }}
          />
          / {total}
        </label>
        <button type="button" className="btn btn-main" onClick={next} disabled={!canNext}>
          <span className="fy">{w.next}</span>
        </button>
      </div>
    </div>
  );
}
