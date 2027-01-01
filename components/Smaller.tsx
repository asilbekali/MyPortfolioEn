"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Underline } from "@/components/Ink";
import { useLanguage } from "@/components/Language";
import Tech from "@/components/Tech";
import type { Small } from "@/data/content";
import type { In } from "@/lib/lang";
import { holdScroll } from "@/lib/scroll";

/** Small projects. A click opens a card about the problem, the answer and the tools. */
export default function Smaller({ smaller }: { smaller: In<Small>[] }) {
  const { w } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const [way, setWay] = useState(1);
  const s = smaller[i];

  const step = (n: number) => {
    setWay(n);
    setI((v) => (v + n + smaller.length) % smaller.length);
  };

  // The card drops away first, and then the window really closes.
  const close = () => {
    const d = dialog.current;
    if (!d?.open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return d.close();
    d.classList.add("closing");
    setTimeout(() => {
      d.classList.remove("closing");
      d.close();
    }, 300);
  };

  return (
    <>
      <ul className="smaller">
        {smaller.map((p, n) => (
          <li key={p.name} data-in="drop">
            <button
              type="button"
              className="card"
              aria-haspopup="dialog"
              onClick={() => {
                setWay(1);
                setI(n);
                dialog.current?.showModal();
                holdScroll(true);
              }}
            >
              <span className="smaller-pic">
                <Image src={p.image} alt="" width={900} height={600} sizes="(min-width: 900px) 30vw, 50vw" style={{ objectPosition: p.focus }} />
              </span>
              <b>
                {p.name}
                <svg className="more" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </b>
              <span>{p.text}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="about-small"
        aria-labelledby="small-name"
        data-lenis-prevent
        onClose={() => holdScroll(false)}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => e.target === dialog.current && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className={`about-small-card ${way < 0 ? "from-left" : ""}`}>
          {/* A new key on every project, so the whole card plays again. */}
          <div className="about-small-pic" key={`pic ${s.name}`}>
            <Image src={s.image} alt="" width={1100} height={733} sizes="(min-width: 760px) 460px, 100vw" style={{ objectPosition: s.focus }} />
          </div>
          <div className="about-small-text" key={s.name}>
            <h3 id="small-name">
              {s.name}
              <Underline />
            </h3>
            <p className="role">{s.text}</p>
            <div>
              <h4 className="hand">{w.work.problem}</h4>
              <p>{s.problem}</p>
            </div>
            <div>
              <h4 className="hand">{w.work.does}</h4>
              <p>{s.does}</p>
            </div>
            <div>
              <h4 className="hand">{w.work.built}</h4>
              <Tech names={s.tech} label={w.about.tools} />
            </div>
          </div>
          <div className="about-small-bar">
            <button type="button" className="btn btn-line" onClick={() => step(-1)}>
              <span className="fy">{w.back}</span>
            </button>
            <button type="button" className="btn btn-line" onClick={() => step(1)}>
              <span className="fy">{w.next}</span>
            </button>
            {s.live && (
              <a className="btn btn-main" href={s.live} target="_blank" rel="noopener noreferrer">
                <span className="fy">{w.work.openIt}</span>
              </a>
            )}
            <button type="button" className="about-small-x" aria-label={w.close} onClick={close}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
