"use client";

import Glyph from "@/components/Glyph";
import type { CSSProperties } from "react";
import { LanguageRow, useLanguage } from "@/components/Language";
import { contact } from "@/data/content";
import { colors } from "@/data/glyphs";
import { goTo } from "@/lib/scroll";

const socials = [
  ["Telegram", "telegram", contact.telegram.href],
  ["Instagram", "instagram", contact.instagram.href],
  ["LinkedIn", "linkedin", contact.linkedin.href],
  ["GitHub", "github", contact.github.href],
] as const;

/** `plain` is for pages without the wire, where the bulb is simply on. */
export default function Footer({ plain = false }: { plain?: boolean }) {
  const { w } = useLanguage();
  return (
    <footer className={`foot ${plain ? "lit" : ""}`}>
      <div className="wrap">
        <svg className="bulb" viewBox="0 0 120 190" aria-hidden="true">
          <path className="bulb-cap" d="M44 6h32v8H44zM41 16h38v8H41zM41 26h38v8H41zM44 36h32v8H44z" />
          <path className="bulb-glass" d="M44 46c0 22-34 32-34 76a50 50 0 0 0 100 0c0-44-34-54-34-76Z" />
          <path className="bulb-thread" d="M50 46v42l-10 26 10-8 10 8 10-8 10 8-10-26V46" />
        </svg>
        <p className="foot-line hand">{w.footer.line}</p>
        <ul>
          {socials.map(([name, icon, href]) => (
            <li key={name}>
              <a className="link link-light" style={{ "--brand": colors[icon] } as CSSProperties} href={href} target="_blank" rel="noopener noreferrer">
                <Glyph name={icon} />
                <span className="ul">{name}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="foot-end">
          <p>© {new Date().getFullYear()} Asilbek Abdugafforov, {w.footer.city}</p>
          <LanguageRow />
          <button type="button" className="chip" onClick={() => goTo("#top")}>
            {w.footer.top}
          </button>
        </div>
      </div>
    </footer>
  );
}
