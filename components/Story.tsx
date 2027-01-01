"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Count from "@/components/Count";
import { Torn, Underline } from "@/components/Ink";
import PlusSigns from "@/components/PlusSigns";
import { chapters, type Chapter } from "@/data/content";

function Flashlight() {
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
        <div>
          <b>Radar</b>
          <p>
            A radio wave is sent out. It strikes an object and returns as an echo. The time it takes tells the operator
            how far away the object is, even at night or in fog.
          </p>
          <b>Computer</b>
          <p>
            The first electronic machines filled whole rooms. They were built to break codes and to work out tables of
            numbers faster than any person could.
          </p>
        </div>
        <div>
          <b>Network</b>
          <p>
            A message is cut into small packets. Each finds its own way from one machine to the next, and at the end
            they are put back together. If one road is closed, they take another.
          </p>
          <b>Transistor</b>
          <p>A tiny switch with no moving parts. Put enough of them together and they can remember, count and decide.</p>
        </div>
      </div>
      <p className="torch-hint">Move the light to read</p>
    </div>
  );
}

function Visual({ kind, active }: { kind: Chapter["visual"]; active: boolean }) {
  switch (kind) {
    case "plus":
      return <PlusSigns active={active} />;
    case "book":
      return <Flashlight />;
    case "generator":
      return <Pic src="/opening.jpg" alt="A hand-cranked generator with a spark between its two metal balls" cls="crop-gen" />;
    case "robot":
      return <Pic src="/schoolreward_forrobotics.jpg" alt="Asilbek at school holding a framed certificate" cls="crop-robot" />;
    case "class":
      return <Pic src="/NajotTa'limclasses.jpg" alt="Students with laptops listening to a teacher at Najot Ta’lim" cls="crop-class" />;
    case "work":
      return <Pic src="/atwork.jpg" alt="Asilbek thinking over a laptop covered in stickers" cls="crop-work" />;
  }
}

const Pic = ({ src, alt, cls }: { src: string; alt: string; cls: string }) => (
  <div className={`pic ${cls}`}>
    <Image src={src} alt={alt} fill sizes="(min-width: 900px) 55vw, 100vw" />
  </div>
);

const count = chapters.length;

/** Six pages. They turn by themselves, and wait while you point at them. */
export default function Story() {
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
            How I got here
            <Underline />
          </h2>
          <button type="button" className="chip" onClick={() => setStopped((v) => !v)}>
            {stopped ? "Play" : "Pause"}
          </button>
        </div>
        <div
          className="story-page"
          onTouchStart={(e) => {
            touch.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const d = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(d) > 60 && !(e.target as HTMLElement).closest(".torch")) go(i + (d < 0 ? 1 : -1));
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
                <span className="fy">Back</span>
              </button>
              <button type="button" className="btn btn-main" onClick={() => go(i + 1)}>
                <span className="fy">Next</span>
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
