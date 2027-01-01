"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState, type PointerEvent } from "react";
import Count from "@/components/Count";
import { Bits, Steps } from "@/components/Explain";
import { Torn, Underline } from "@/components/Ink";
import { useLanguage } from "@/components/Language";
import PlusSigns from "@/components/PlusSigns";
import type { Chapter } from "@/data/content";
import type { In } from "@/lib/lang";

function Flashlight() {
  const w = useLanguage().w.story;
  const box = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    box.current!.classList.add("held");
    box.current!.style.setProperty("--x", `${((e.clientX - r.left) / r.width) * 100}%`);
    box.current!.style.setProperty("--y", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <div className="torch" ref={box} onPointerMove={move} onPointerDown={move}>
      <div className="torch-page" aria-hidden="true">
        {[w.pages.slice(0, 2), w.pages.slice(2)].map((side, n) => (
          <div key={n}>
            {side.map((p) => (
              <Fragment key={p.name}>
                <b>{p.name}</b>
                <p>{p.text}</p>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
      <p className="torch-hint">{w.light}</p>
    </div>
  );
}

function Visual({ kind, active }: { kind: Chapter["visual"]; active: boolean }) {
  const w = useLanguage().w.story;
  switch (kind) {
    case "plus":
      return <PlusSigns active={active} />;
    case "steps":
      return <Steps active={active} />;
    case "bits":
      return <Bits />;
    case "book":
      return <Flashlight />;
    case "generator":
      return <Pic src="/opening.jpg" alt={w.generator} cls="crop-gen" />;
    case "robot":
      return <Pic src="/schoolreward_forrobotics.jpg" alt={w.robot} cls="crop-robot" />;
    case "class":
      return <Pic src="/NajotTa'limclasses.jpg" alt={w.class} cls="crop-class" />;
    case "work":
      return <Pic src="/atwork.jpg" alt={w.work} cls="crop-work" />;
  }
}

const Pic = ({ src, alt, cls }: { src: string; alt: string; cls: string }) => (
  <div className={`pic ${cls}`}>
    <Image src={src} alt={alt} fill sizes="(min-width: 900px) 55vw, 100vw" />
  </div>
);

/** One page for each chapter. They turn by themselves, and wait while you point at them. */
export default function Story({ chapters }: { chapters: In<Chapter>[] }) {
  const { w } = useLanguage();
  const count = chapters.length;
  const box = useRef<HTMLElement>(null);
  const [{ i, last }, setPage] = useState({ i: 0, last: -1 });
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const [stopped, setStopped] = useState(false);
  const touch = useRef(0);
  const c = chapters[i];

  const go = (n: number) => setPage((p) => ({ i: (n + count) % count, last: p.i }));

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    seen.observe(box.current!);
    return () => seen.disconnect();
  }, []);

  return (
    <section className="story" id="story" ref={box}>
      <Torn n={1} tone="night" />
      <div className="wrap" onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)} onPointerLeave={() => setHover(false)}>
        <div className="head">
          <h2 data-in>
            {w.story.title}
            <Underline />
          </h2>
          <button type="button" className="chip" onClick={() => setStopped((v) => !v)}>
            {stopped ? w.story.play : w.story.pause}
          </button>
        </div>
        <div
          className="story-page"
          // Nobody should lose the page while typing.
          onFocus={(e) => (e.target as HTMLElement).matches("input") && setStopped(true)}
          onTouchStart={(e) => {
            touch.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const d = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(d) > 60 && !(e.target as HTMLElement).closest(".torch, input")) go(i + (d < 0 ? 1 : -1));
          }}
        >
          {/* All pages are ready at once, so a picture never arrives late. */}
          <div className="story-visuals">
            {chapters.map((ch, n) => (
              <div
                key={ch.visual}
                className={`story-visual ${n === i ? "on" : n === last ? "off" : ""}`}
                aria-hidden={n !== i}
                inert={n !== i}
              >
                <Visual kind={ch.visual} active={n === i && inView} />
              </div>
            ))}
          </div>
          <div className="story-side">
            {/* Every text is laid out in the same place, so the page never changes height. */}
            {chapters.map((ch, n) => (
              <div key={ch.title} className={`story-text ${n === i ? "on" : ""}`} aria-hidden={n !== i}>
                <h3>{ch.title}</h3>
                <p>{n === i ? <Count key={c.title}>{ch.text}</Count> : ch.text}</p>
              </div>
            ))}
            <div className="story-move">
              <button type="button" className="btn btn-glass" onClick={() => go(i - 1)}>
                <span className="fy">{w.back}</span>
              </button>
              <button type="button" className="btn btn-main" onClick={() => go(i + 1)}>
                <span className="fy">{w.next}</span>
              </button>
            </div>
          </div>
        </div>
        <ol className={`story-list ${inView && !hover && !stopped ? "" : "paused"}`}>
          {chapters.map((ch, n) => (
            <li key={ch.title}>
              <button type="button" onClick={() => go(n)} aria-current={n === i ? "step" : undefined}>
                <span>{n + 1}</span>
                <b>{ch.title}</b>
                {/* This line is the clock: when it is full, the next page comes. */}
                {n === i && <i onAnimationEnd={() => go(i + 1)} />}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
