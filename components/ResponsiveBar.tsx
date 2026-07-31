"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const techs = [
  "theasilbek.hq",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "Prisma",
  "PostgreSQL",
  "Docker",
];

export default function ResponsiveAppBar() {
  const [index, setIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % techs.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const text = techs[index];
  const isBrand = text === "theasilbek.hq";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1300] transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-black/60 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        {/* BRAND */}
        <motion.a
          href="#"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br from-purple-500/30 to-blue-500/20 font-mono text-sm font-bold text-white">
            A
          </span>
          <span className="hidden text-[15px] font-semibold tracking-tight text-white sm:inline">
            Asilbek
            <span className="text-purple-400">.</span>
          </span>
        </motion.a>

        {/* ANIMATED TECH TICKER */}
        <div className="flex items-center gap-2.5 font-mono text-[13px] sm:text-sm">
          <span className="hidden text-gray-500 sm:inline">building with</span>
          <div className="flex h-6 items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={text}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className={`font-semibold tracking-wide ${
                  isBrand ? "text-purple-400" : "text-white"
                }`}
              >
                {text}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
