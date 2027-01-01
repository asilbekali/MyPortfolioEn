"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { bare, langNames, langs, localPath, type In, type Lang } from "@/lib/lang";
import type { words } from "@/data/words";

type Value = { lang: Lang; w: In<typeof words> };
const Context = createContext<Value | null>(null);

export const LanguageProvider = ({ value, children }: { value: Value; children: ReactNode }) => <Context value={value}>{children}</Context>;

/** The language of this page: its name, its words, and a way to keep links inside it. */
export function useLanguage() {
  const v = useContext(Context)!;
  return { ...v, to: (path: string) => localPath(v.lang, path) };
}

const Links = () => {
  const { lang } = useLanguage();
  const path = bare(usePathname());
  return langs.map((code) => (
    // A full page load, so the new language starts clean.
    <a key={code} href={localPath(code, path)} hrefLang={code} lang={code} aria-current={code === lang ? "true" : undefined}>
      <span className="ul">{langNames[code]}</span>
    </a>
  ));
};

/** Two small letters in the menu. They open a paper note with the three languages. */
export function LanguageMenu() {
  const { lang, w } = useLanguage();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => !box.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      box.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <div className="langs" ref={box}>
      <button type="button" aria-expanded={open} aria-label={`${w.language}: ${langNames[lang]}`} onClick={() => setOpen((v) => !v)}>
        {lang.toUpperCase()}
      </button>
      {open && (
        <div className="langs-note">
          <span className="tape" />
          <Links />
        </div>
      )}
    </div>
  );
}

/** The same three languages in the footer, written out. */
export function LanguageRow() {
  const { w } = useLanguage();
  return (
    <nav className="langs-row" aria-label={w.language}>
      <Links />
    </nav>
  );
}
