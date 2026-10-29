"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Logo } from "@/components/ui";
import { useContact } from "@/components/ContactModal";

const links = [
  { href: "#work", label: "Work" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#compare", label: "Why me" },
  { href: "#meet", label: "About" },
];

export default function ResponsiveAppBar() {
  const [open, setOpen] = useState(false);
  const openContact = useContact();

  return (
    <header className="fixed inset-x-0 top-0 z-[1300] border-b border-line bg-background/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-5">
        <a href="#top" className="flex items-center gap-1.5 text-[22px] font-semibold tracking-[-0.04em]">
          <Logo />
          asilbek
        </a>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 text-[15px] text-ink-soft/80 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-black">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={openContact}
            className="rounded-full bg-black px-5 py-2.5 text-[15px] font-medium text-white transition-transform hover:scale-[1.03] active:scale-[0.97]"
          >
            Contact me
          </button>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-line md:hidden"
          >
            <span className={`h-[1.5px] w-4 bg-black transition-transform ${open ? "translate-y-[3.25px] rotate-45" : ""}`} />
            <span className={`h-[1.5px] w-4 bg-black transition-transform ${open ? "-translate-y-[3.25px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            <div className="px-4 py-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="display block py-2.5 text-3xl"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
