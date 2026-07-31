"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Transition, Variants } from "framer-motion";

// MUI Icons
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import TerminalIcon from "@mui/icons-material/Terminal";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import TelegramIcon from "@mui/icons-material/Telegram";
import PhoneIcon from "@mui/icons-material/Phone";
import VerifiedIcon from "@mui/icons-material/Verified";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

import { SvgIconProps } from "@mui/material";

interface SocialIconProps {
  Icon: React.ElementType<SvgIconProps>;
  href?: string;
  onClick?: () => void;
  label: string;
}

// iOS-style spring curve — explicitly typed so TS accepts "spring" as a literal
const iosSpring: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 24,
  mass: 0.9,
};

// Staggered fade-up reveal
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const stack = [
  "TypeScript",
  "Node.js",
  "NestJS",
  "Prisma",
  "PostgreSQL",
  "MongoDB",
  "React",
  "Next.js",
  "Docker",
];

export default function Me() {
  const [showModal, setShowModal] = useState(false);
  const handleXClick = () => setShowModal(true);

  return (
    <div className="grain relative flex h-[100dvh] items-center justify-center overflow-hidden bg-[#050505] font-sans text-white">
      {/* BACKGROUND LAYERS */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 75% 60% at 50% 45%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 60% at 50% 45%, #000 35%, transparent 100%)",
        }}
      />
      <div className="glow-pulse pointer-events-none absolute left-1/2 top-1/4 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[130px] sm:h-[520px] sm:w-[520px]" />
      <div className="pointer-events-none absolute left-[74%] top-1/3 h-[220px] w-[220px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[120px] sm:h-[340px] sm:w-[340px]" />
      <div className="pointer-events-none absolute bottom-8 left-[22%] h-[200px] w-[200px] rounded-full bg-fuchsia-600/10 blur-[120px]" />

      {/* CONTENT */}
      <motion.main
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex w-full max-w-2xl flex-col items-center px-5 text-center"
      >
        {/* AVAILABILITY BADGE */}
        <motion.div variants={fadeUp} className="mb-6 sm:mb-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium text-gray-300 backdrop-blur-md sm:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            Available for new opportunities
          </span>
        </motion.div>

        {/* AVATAR */}
        <motion.div variants={fadeUp} className="relative mb-5 sm:mb-6">
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-purple-500/60 via-fuchsia-400/40 to-blue-500/60 blur-md" />
            <motion.div
              whileHover={{ scale: 1.06, rotate: 2 }}
              whileTap={{ scale: 0.97 }}
              transition={iosSpring}
              className="relative h-20 w-20 overflow-hidden rounded-full border-[3px] border-white/10 bg-[#111] shadow-2xl ring-1 ring-white/10 sm:h-24 sm:w-24"
            >
              <img
                src="/me.jpeg"
                alt="Asilbek"
                className="h-full w-full object-cover object-center"
                draggable={false}
              />
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...iosSpring, delay: 0.5 }}
              className="absolute bottom-0 right-0 rounded-full bg-[#050505] p-[3px] shadow-lg"
            >
              <VerifiedIcon sx={{ fontSize: 22 }} className="text-blue-400" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* NAME + TITLE */}
        <motion.p
          variants={fadeUp}
          className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-purple-400/80 sm:text-sm"
        >
          Full-Stack Software Engineer
        </motion.p>
        <motion.h1
          variants={fadeUp}
          className="mb-4 text-4xl font-bold leading-[1.05] tracking-tight sm:mb-5 sm:text-6xl"
        >
          Hey, I&apos;m{" "}
          <span className="shimmer-text bg-gradient-to-r from-purple-400 via-fuchsia-300 to-blue-400 bg-clip-text text-transparent">
            Asilbek
          </span>
        </motion.h1>

        {/* DESCRIPTION */}
        <motion.p
          variants={fadeUp}
          className="mb-7 max-w-xl text-sm leading-relaxed text-gray-400 sm:mb-8 sm:text-lg"
        >
          I build scalable backend systems and modern web apps — turning complex
          problems into <span className="text-white">clean architecture</span>{" "}
          with <span className="text-white">Node.js, NestJS &amp; Prisma</span>.
        </motion.p>

        {/* ACTIONS */}
        <motion.div
          variants={fadeUp}
          className="mb-7 flex w-full flex-col items-center gap-3 sm:mb-8 sm:w-auto sm:flex-row sm:gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={iosSpring}
            onClick={() =>
              (window.location.href = "mailto:asilbekabdugafforov7@gmail.com")
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-medium text-black shadow-[0_0_30px_-8px_rgba(255,255,255,0.5)] transition-shadow hover:shadow-[0_0_40px_-6px_rgba(255,255,255,0.7)] sm:w-auto sm:py-3.5"
          >
            <AlternateEmailIcon sx={{ fontSize: 20 }} />
            Contact Me
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={iosSpring}
            onClick={() =>
              window.open(
                "https://github.com/asilbekali?tab=repositories",
                "_blank",
              )
            }
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/10 sm:w-auto sm:py-3.5"
          >
            <TerminalIcon sx={{ fontSize: 20 }} />
            View Projects
            <ArrowOutwardIcon
              sx={{ fontSize: 16 }}
              className="opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </motion.button>
        </motion.div>

        {/* SOCIALS */}
        <motion.div
          variants={fadeUp}
          className="mb-8 flex items-center gap-1 sm:mb-9"
        >
          <SocialIcon
            Icon={GitHubIcon}
            href="https://github.com/asilbekali"
            label="GitHub"
          />
          <SocialIcon
            Icon={LinkedInIcon}
            href="https://linkedin.com"
            label="LinkedIn"
          />
          <SocialIcon Icon={XIcon} onClick={handleXClick} label="X" />
          <SocialIcon
            Icon={TelegramIcon}
            href="https://t.me/asilbek_nt"
            label="Telegram"
          />
          <SocialIcon Icon={PhoneIcon} href="tel:+998777567882" label="Call" />
        </motion.div>

        {/* TECH STACK MARQUEE */}
        <motion.div variants={fadeUp} className="w-full">
          <div className="marquee-mask relative overflow-hidden">
            <div className="marquee-track flex w-max gap-2.5">
              {[...stack, ...stack].map((tech, i) => (
                <span
                  key={i}
                  className="whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-gray-400 sm:text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.main>

      {/* MODAL */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={iosSpring}
              onClick={(e) => e.stopPropagation()}
              className="max-w-sm rounded-2xl border border-white/10 bg-[#111]/90 p-6 text-center shadow-2xl backdrop-blur-xl"
            >
              <h2 className="mb-2 text-xl font-bold">😄 Oops!</h2>
              <p className="text-gray-300">
                Sorry, I don&apos;t use X (Twitter). I&apos;m focused on building
                real backend systems 🚀
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={iosSpring}
                onClick={() => setShowModal(false)}
                className="mt-4 rounded-lg bg-white px-4 py-2 font-medium text-black"
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* SOCIAL ICON */
const SocialIcon: React.FC<SocialIconProps> = ({
  Icon,
  href,
  onClick,
  label,
}) => {
  const content = (
    <motion.div
      whileHover={{ scale: 1.15, y: -3 }}
      whileTap={{ scale: 0.9 }}
      transition={iosSpring}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-transparent text-gray-400 transition-colors hover:border-white/10 hover:bg-white/5 hover:text-white"
      onClick={onClick}
    >
      <Icon sx={{ fontSize: 22 }} />
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
      >
        {content}
      </a>
    );
  }
  return content;
};
