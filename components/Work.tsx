"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import { featured } from "@/data/projects";
import { Connector, ease, Reveal, ScrollHeading } from "@/components/ui";

const CYCLE = 7000;

export default function Work() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const p = featured[active];

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % featured.length), CYCLE);
    return () => clearTimeout(id);
  }, [active, auto]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <section id="work" className="mx-auto max-w-[1440px] px-3 pt-10 sm:px-6">
      <Connector className="mb-14" />
      <ScrollHeading
        text="[Your] product, Not a Template"
        className="mb-10 text-center text-[clamp(2.2rem,4.4vw,3.4rem)]"
      />

      {/* TABS */}
      <div className="mx-auto mb-8 flex max-w-[1140px] gap-2 overflow-x-auto pb-1" data-lenis-prevent>
        {featured.map((f, i) => (
          <button
            key={f.slug}
            onClick={() => pick(i)}
            className={`mono relative flex min-w-[150px] flex-1 items-center justify-center gap-2.5 pb-4 pt-2 text-[14px] uppercase transition-colors sm:text-[15px] ${
              i === active ? "text-black" : "text-muted hover:text-black"
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-[5px] border text-[11px] ${
                i === active ? "border-accent text-accent" : "border-current"
              }`}
            >
              {i + 1}
            </span>
            {f.title}
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-black/10" />
            {i === active && (
              <motion.span
                key={`${active}-${auto}`}
                initial={{ scaleX: auto ? 0 : 1 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: auto ? CYCLE / 1000 : 0, ease: "linear" }}
                className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent"
              />
            )}
          </button>
        ))}
      </div>

      {/* PANEL */}
      <Reveal>
        <div id={p.slug} className="rim grid gap-2 rounded-[30px] p-2 md:min-h-[600px] md:grid-cols-[0.55fr_1fr]">
          <AnimatePresence mode="wait">
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(8px)" }}
              transition={{ duration: 0.45, ease }}
              className="flex flex-col justify-between gap-12 rounded-[24px] border border-line bg-white p-7 sm:p-9"
            >
              <div>
                <FlagOutlinedIcon sx={{ fontSize: 28 }} className="mb-4" />
                <h3 className="mb-3 text-[28px] font-medium tracking-[-0.03em]">{p.title}</h3>
                <p className="mono whitespace-pre-line text-[16px] leading-snug text-accent">{p.tagline}</p>
              </div>
              <div>
                <p className="mb-2 text-[16px] font-medium">&ldquo;{p.quote}&rdquo;</p>
                <p className="mb-6 text-[14px] leading-relaxed text-ink-soft/70">{p.description}</p>
                <div className="mb-6 h-px bg-line" />
                <div className="flex flex-wrap gap-2">
                  {p.live ? (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-full bg-black px-5 py-2.5 text-[14px] font-medium text-white"
                    >
                      Visit live
                      <ArrowOutwardIcon sx={{ fontSize: 16 }} className="transition-transform group-hover:rotate-45" />
                    </a>
                  ) : (
                    <span className="mono inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-4 py-2.5 text-[13px] text-muted">
                      <LockOutlinedIcon sx={{ fontSize: 15 }} />
                      Private client project
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="relative min-h-[460px] overflow-hidden rounded-[24px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease }}
                className="absolute inset-0"
              >
                <Image src={p.image!} alt={`${p.title} — ${p.kicker}`} fill sizes="(min-width: 768px) 62vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* floating UI cards */}
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-auto sm:bottom-auto sm:right-[8%] sm:top-1/2 sm:w-[400px] sm:-translate-y-1/2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={p.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.6, ease, delay: 0.15 }}
                  className="rounded-[22px] bg-white/45 p-1.5 shadow-2xl backdrop-blur-xl"
                >
                  {p.events!.map((e, i) => (
                    <motion.div
                      key={e.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease, delay: 0.3 + i * 0.15 }}
                      className="mb-1.5 flex gap-3 rounded-[18px] bg-white p-4 last:mb-0"
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                          i === 0 ? "bg-black text-white" : "bg-[#5a1408] text-accent"
                        }`}
                      >
                        <BoltRoundedIcon sx={{ fontSize: 22 }} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[15px] font-semibold leading-tight">{e.title}</p>
                          <span className="shrink-0 text-[13px] text-muted">{e.time}</span>
                        </div>
                        <p className="mt-0.5 text-[14px] text-muted">
                          {e.sub}
                          {e.code && <span className="mono ml-2 text-accent">{e.code}</span>}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
