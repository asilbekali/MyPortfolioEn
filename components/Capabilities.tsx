"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import WebRoundedIcon from "@mui/icons-material/WebRounded";
import GraphicEqRoundedIcon from "@mui/icons-material/GraphicEqRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import HubRoundedIcon from "@mui/icons-material/HubRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import { ease, Reveal } from "@/components/ui";

const blocks = [
  {
    title: "Built for the way\nproducts really ship.",
    sub: "Production-ready backends\nthat get better over time.",
    foot: "No more rigid templates",
    body: "NestJS services, Prisma schemas and PostgreSQL designed around your real workflows — auth, RBAC, queues and documented APIs.",
    image: "/work/sunset.jpg",
    chips: [
      { Icon: StorageRoundedIcon, t: "PostgreSQL + Prisma", s: "Data model" },
      { Icon: LockRoundedIcon, t: "JWT · RBAC · OAuth", s: "Security" },
      { Icon: HubRoundedIcon, t: "REST · GraphQL · WebSockets", s: "APIs" },
    ],
  },
  {
    title: "Interfaces built\nfor your users.",
    sub: "Screens that show\njust what's needed.",
    foot: "Admin panels included",
    body: "React and Next.js frontends that load fast and stay consistent — from landing page to the admin console your team lives in.",
    image: "/work/hamroh.jpg",
    chips: [
      { Icon: WebRoundedIcon, t: "Next.js · React 19", s: "Frontend" },
      { Icon: SpeedRoundedIcon, t: "Core Web Vitals green", s: "Performance" },
    ],
  },
  {
    title: "AI that lives\nin the product.",
    sub: "Always shipping.\nAlways improving.",
    foot: "From notebook to production",
    body: "Speech, translation and vision pipelines — ASR, NMT, TTS and pose detection — wired into real products with FastAPI and Docker.",
    image: "/work/thlabs.jpg",
    chips: [
      { Icon: GraphicEqRoundedIcon, t: "ASR → NMT → TTS", s: "Pipeline" },
      { Icon: HubRoundedIcon, t: "FastAPI · Docker", s: "Serving" },
    ],
  },
];

export default function Capabilities() {
  const hero = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="capabilities" className="relative mt-32 bg-black pb-28 text-white">
      {/* image fading from page white into black */}
      <div ref={hero} className="relative h-[60vh] max-h-[640px] min-h-[380px] overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-[-8%_0]">
          <Image src="/work/valley.jpg" alt="" fill sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(255,64,0,0.45),transparent_60%)] mix-blend-screen" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-black" />
        <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-background to-transparent" />
      </div>

      <div className="relative mx-auto -mt-28 max-w-[1200px] px-3 sm:px-6">
        {blocks.map((b, i) => (
          <div key={b.title}>
            {i > 0 && (
              <div className="grid grid-cols-[0.6fr_1fr] py-6">
                {[0, 1].map((k) => (
                  <div key={k} className="flex flex-col items-center">
                    <span className="h-1 w-1 rounded-full bg-accent" />
                    <span className="h-12 w-px bg-accent/60" />
                    <span className="h-1 w-1 rounded-full bg-accent" />
                  </div>
                ))}
              </div>
            )}
            <Reveal>
              <div className="grid gap-2 rounded-[30px] bg-[#111] p-2 md:grid-cols-[0.6fr_1fr]">
                <div className="flex min-h-[340px] flex-col justify-between rounded-[24px] border border-white/5 bg-card-dark p-7 sm:p-9">
                  <div>
                    <h3 className="mb-3 whitespace-pre-line text-[26px] font-medium leading-[1.15] tracking-[-0.03em]">
                      {b.title}
                    </h3>
                    <p className="mono whitespace-pre-line text-[15px] text-accent">{b.sub}</p>
                  </div>
                  <div>
                    <p className="mb-2 text-[14px] font-medium">{b.foot}</p>
                    <p className="text-[13px] leading-relaxed text-white/50">{b.body}</p>
                  </div>
                </div>

                <div className="relative min-h-[360px] overflow-hidden rounded-[24px]">
                  <Image src={b.image} alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover grayscale" />
                  <div className="absolute inset-0 bg-[#ff2a00] mix-blend-multiply" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />

                  <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 sm:inset-x-auto sm:right-[10%] sm:w-[340px]">
                    {b.chips.map(({ Icon, t, s }, k) => (
                      <motion.div
                        key={t}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease, delay: 0.2 + k * 0.12 }}
                        className="mb-2 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/75 p-3 backdrop-blur-md"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3a0d05] text-accent">
                          <Icon sx={{ fontSize: 20 }} />
                        </span>
                        <span>
                          <span className="block text-[14px] font-medium">{t}</span>
                          <span className="block text-[11px] text-white/45">{s}</span>
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
