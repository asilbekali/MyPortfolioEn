"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Connector, Logo, Reveal, ScrollHeading } from "@/components/ui";
import { contacts, useContact } from "@/components/ContactModal";

const pages = [
  { href: "#work", label: "Work" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#compare", label: "Why me" },
  { href: "#meet", label: "About" },
];

export default function Contact() {
  const banner = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: banner, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const openContact = useContact();

  return (
    <>
      {/* READY CTA */}
      <section className="pt-28 sm:pt-36">
        <Connector className="mb-10" />
        <div className="px-4 text-center">
          <ScrollHeading
            text="Ready to build it?"
            className="mb-4 text-[clamp(2.2rem,4.4vw,3.4rem)]"
          />
          <Reveal>
            <p className="mb-8 text-[15px] text-ink-soft/70">
              From nothing to everything — tell me what you want to build.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={openContact}
                className="rounded-full bg-black px-7 py-4 text-[16px] font-medium text-white transition-transform hover:scale-[1.03]"
              >
                Contact me
              </button>
              <a
                href="tel:+998777567882"
                className="rounded-full border border-black/15 bg-white px-7 py-4 text-[16px] font-medium transition-colors hover:border-black"
              >
                Call +998 77 756 78 82
              </a>
            </div>
          </Reveal>
        </div>

        <div ref={banner} className="relative mt-16 h-[56vh] min-h-[340px] overflow-hidden">
          <motion.div style={{ scale }} className="absolute inset-0">
            <Image src="/work/cta.jpg" alt="" fill sizes="100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-background to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white">
        <div className="mx-auto max-w-[1180px] px-4 pb-10 pt-12 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-10">
            <div>
              <Logo className="mb-5 h-9 w-9" />
              <p className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.035em]">
                Full-Stack Software Engineer,
                <br />
                <span className="text-white/45">From Nothing to Everything</span>
                <span className="text-accent">!</span>
              </p>
            </div>
            <div className="text-[14px]">
              <p className="mb-3 font-medium">Pages</p>
              {pages.map((p) => (
                <a key={p.href} href={p.href} className="block py-1 text-white/50 transition-colors hover:text-white">
                  {p.label}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-6 text-[13px] text-white/40">
            <span>© {new Date().getFullYear()} Asilbek Abdug&apos;afforov · Tashkent</span>
            <div className="flex items-center gap-2">
              {contacts.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white hover:text-black"
                >
                  <Icon sx={{ fontSize: 20 }} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
