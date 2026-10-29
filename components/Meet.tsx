"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { Connector, PixelGlyph, Reveal, ScrollHeading } from "@/components/ui";

const line = "Building your product, today.";

export default function Meet() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setTyped((n) => {
        if (n >= line.length) clearInterval(id);
        return Math.min(n + 1, line.length);
      });
    }, 55);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <section id="meet" className="mx-auto max-w-[1180px] px-4 pt-28 sm:px-6 sm:pt-36">
      <div className="mb-10 flex flex-col items-center gap-6">
        <Connector />
        <PixelGlyph />
      </div>

      <div className="text-center">
        <ScrollHeading text="Meet Asilbek" className="text-[clamp(2.2rem,4.4vw,3.4rem)]" />
        <ScrollHeading
          text="Full-Stack Software Engineer. From Nothing to Everything!"
          className="mx-auto max-w-3xl text-[clamp(2.2rem,4.4vw,3.4rem)]"
        />
      </div>

      <Connector className="my-10" />

      <Reveal>
        <div ref={ref} className="rim mx-auto grid max-w-[820px] gap-2 rounded-[26px] p-2 sm:grid-cols-2">
          <a
            href="https://github.com/asilbekali"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-[4/3] overflow-hidden rounded-[20px] bg-black"
          >
            <img
              src="/me.jpeg"
              alt="Asilbek"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-black/55 py-1.5 pl-2 pr-4 text-[13px] text-white backdrop-blur">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-black">
                <PlayArrowRoundedIcon sx={{ fontSize: 18 }} />
              </span>
              My story
            </span>
          </a>
          <div className="mono flex aspect-[4/3] flex-col justify-between rounded-[20px] bg-card-dark p-6 text-[15px] text-white">
            <p>
              {line.slice(0, typed)}
              <span className="caret text-accent">|</span>
            </p>
            <p className="text-white/60">
              <span className="text-accent">Asilbek</span> — Full-stack software engineer
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
