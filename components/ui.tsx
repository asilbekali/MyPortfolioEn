"use client";

import { ReactNode, useRef } from "react";
import {
  motion,
  MotionValue,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

// Red </> code mark.
export function Logo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="12" fill="var(--accent)" />
      <path
        d="M8.6 8.2 4.9 12l3.7 3.8M15.4 8.2l3.7 3.8-3.7 3.8M13.3 6.8l-2.6 10.4"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

// Blur + rise entrance used for most blocks.
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Letter({
  c,
  progress,
  range,
  accent,
}: {
  c: string;
  progress: MotionValue<number>;
  range: [number, number];
  accent?: boolean;
}) {
  const color = useTransform(
    progress,
    range,
    ["rgba(0,0,0,0.14)", accent ? "var(--accent)" : "rgba(0,0,0,1)"],
  );
  return <motion.span style={{ color }}>{c}</motion.span>;
}

// Centered heading whose letters fill in left-to-right as it scrolls into view.
// Wrap the accented part in [brackets].
export function ScrollHeading({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.45"],
  });

  const letters: { c: string; accent: boolean }[] = [];
  let accent = false;
  for (const c of text) {
    if (c === "[") accent = true;
    else if (c === "]") accent = false;
    else letters.push({ c, accent });
  }

  return (
    <h2 ref={ref} className={`display ${className}`}>
      {letters.map((l, i) => (
        <Letter
          key={i}
          c={l.c}
          accent={l.accent}
          progress={scrollYProgress}
          range={[i / letters.length, (i + 1) / letters.length]}
        />
      ))}
    </h2>
  );
}

// Thin red vertical line with dot ends that draws itself between sections.
export function Connector({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <div ref={ref} className={`flex flex-col items-center ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      <motion.span
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 0.9, ease }}
        className="h-16 w-px origin-top bg-accent/70"
      />
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
    </div>
  );
}

// Tiny pixel "face" that blinks, like the loader glyph on the reference.
export function PixelGlyph() {
  return (
    <div className="grid grid-cols-5 gap-[2px]" aria-hidden>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        const on = [0, 4, 6, 7, 8].includes(i);
        return (
          <motion.span
            key={i}
            animate={on ? { opacity: [1, 0.15, 1] } : {}}
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.05 }}
            className={`h-[5px] w-[5px] ${on ? "bg-black" : "bg-transparent"}`}
          />
        );
      })}
    </div>
  );
}
