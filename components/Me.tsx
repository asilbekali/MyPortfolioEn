"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, Variants } from "framer-motion";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutlined";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { featured } from "@/data/projects";
import { ease, Logo } from "@/components/ui";

const blurIn: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(12px)" },
  show: (d: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease, delay: d },
  }),
};

export default function Me() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      {/* THREE-COLUMN HERO */}
      <div className="relative mx-auto grid max-w-[1180px] gap-10 px-4 pt-14 sm:px-6 md:grid-cols-[1.35fr_0.85fr_0.85fr] md:gap-0 md:pt-24">
        <motion.div
          variants={blurIn}
          custom={0.05}
          initial="hidden"
          animate="show"
          className="relative z-10 md:border-l md:border-black/15 md:pl-10"
        >
          <h1 className="display text-[clamp(2.5rem,4.6vw,3.9rem)]">
            Full-Stack
            <br />
            Software
            <br />
            Engineer<span className="text-accent">.</span>
          </h1>
        </motion.div>

        {/* PORTRAIT */}
        <motion.div
          variants={blurIn}
          custom={0.25}
          initial="hidden"
          animate="show"
          className="relative mx-auto h-[300px] w-[260px] md:-mb-40 md:h-[440px] md:w-full"
        >
          <img
            src="/me.jpeg"
            alt="Asilbek"
            draggable={false}
            className="h-full w-full object-cover object-top grayscale contrast-[1.05]"
            style={{
              maskImage:
                "radial-gradient(ellipse 60% 62% at 50% 42%, #000 55%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 60% 62% at 50% 42%, #000 55%, transparent 100%)",
            }}
          />
        </motion.div>

        <motion.div
          variants={blurIn}
          custom={0.4}
          initial="hidden"
          animate="show"
          className="relative z-10 md:border-l md:border-r md:border-black/15 md:px-9"
        >
          <p className="mono mb-3 text-[13px] uppercase text-muted">[ My motto ]</p>
          <p className="mb-4 text-[24px] font-semibold leading-[1.15] tracking-[-0.02em]">
            From nothing to everything<span className="text-accent">!</span>
          </p>
          <p className="text-[16px] leading-relaxed text-ink-soft/80">
            I take products from an{" "}
            <span className="text-accent">empty repo to production</span>{" "}—
            backend, frontend and AI, built end to end with NestJS, Prisma
            &amp; Next.js.
          </p>
        </motion.div>
      </div>

      {/* STAGE: curtains + app mockup */}
      <motion.div
        variants={blurIn}
        custom={0.55}
        initial="hidden"
        animate="show"
        className="relative mt-16 md:mt-6"
      >
        <Curtains />
        <div className="relative z-10 mx-auto -mt-[260px] max-w-[1120px] px-3 sm:-mt-[300px] sm:px-6">
          <div className="mb-5 flex justify-center">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-black px-7 py-4 text-[17px] font-medium text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              See my work
              <ArrowOutwardIcon sx={{ fontSize: 18 }} className="transition-transform group-hover:rotate-45" />
            </a>
          </div>
          <AppMockup />
        </div>
      </motion.div>
    </section>
  );
}

function Curtains() {
  return (
    <div className="relative h-[300px] overflow-hidden sm:h-[340px]">
      {/* side photos */}
      <div className="absolute inset-y-0 left-0 w-[12%]">
        <Image src="/work/nasiya.jpg" alt="" fill sizes="12vw" className="object-cover" />
      </div>
      <div className="absolute inset-y-0 right-0 w-[12%]">
        <Image src="/work/lexora.jpg" alt="" fill sizes="12vw" className="object-cover" />
      </div>
      {/* thin white arcs between photo and curtain */}
      <div className="absolute inset-y-0 left-[9%] w-[8%] rounded-tl-[100%] bg-background" />
      <div className="absolute inset-y-0 right-[9%] w-[8%] rounded-tr-[100%] bg-background" />
      {/* red curtain */}
      <div className="absolute inset-y-0 left-[11%] right-[11%] rounded-t-[4px] bg-accent" />
      {/* white stage cut */}
      <div className="absolute left-1/2 top-0 h-[220%] w-[78%] -translate-x-1/2 rounded-[50%] bg-background sm:w-[70%]" />
    </div>
  );
}

function AppMockup() {
  const [active, setActive] = useState(0);
  const p = featured[active];

  return (
    <div className="rim rounded-[28px] p-2 sm:p-3">
      <div className="overflow-hidden rounded-[20px] border border-line bg-white">
        {/* tab bar */}
        <div className="flex items-center gap-3 overflow-x-auto border-b border-line px-4 py-3 text-[12px] text-muted">
          <span className="flex shrink-0 items-center gap-1.5 font-semibold text-black">
            <Logo className="h-4 w-4" /> asilbek
          </span>
          <span className="shrink-0">/ Open projects</span>
          {featured.slice(0, 4).map((f, i) => (
            <button
              key={f.slug}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-md border px-2.5 py-1 transition-colors ${
                i === active ? "border-line bg-background font-medium text-black" : "border-transparent hover:text-black"
              }`}
            >
              {f.title}
            </button>
          ))}
        </div>

        {/* toolbar */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5 text-[12px] text-muted">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white">
            <ChatBubbleOutlineIcon sx={{ fontSize: 16 }} />
          </span>
          <span className="flex rounded-lg border border-line">
            <ChevronLeftIcon sx={{ fontSize: 18 }} />
            <ChevronRightIcon sx={{ fontSize: 18 }} />
          </span>
          <HomeOutlinedIcon sx={{ fontSize: 18 }} />
          <span className="hidden sm:inline">Build prototype /</span>
          <span className="hidden text-black sm:inline">{p.kicker}</span>
          <span className="ml-auto hidden rounded-lg border border-line px-3 py-1.5 sm:block">
            {p.stack.join(" · ")}
          </span>
        </div>

        {/* body */}
        <div className="grid gap-4 p-4 md:grid-cols-[1fr_1.5fr] md:p-5">
          <div className="flex flex-col justify-between gap-6 rounded-2xl bg-background p-5">
            <div>
              <p className="mono mb-2 text-[12px] uppercase text-muted">[ {p.year} ]</p>
              <h3 className="display mb-2 text-[30px]">{p.title}</h3>
              <p className="mono whitespace-pre-line text-[14px] text-accent">{p.tagline}</p>
            </div>
            <p className="text-[14px] leading-relaxed text-ink-soft/80">{p.description}</p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease }}
              className="absolute inset-0"
            >
              <Image src={p.image!} alt={p.title} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
