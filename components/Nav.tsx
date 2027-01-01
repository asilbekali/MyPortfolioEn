"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { LanguageMenu, useLanguage } from "@/components/Language";
import { bare } from "@/lib/lang";
import { goTo } from "@/lib/scroll";

const links = [
  { href: "/#story", label: "story" },
  { href: "/#work", label: "work" },
  { href: "/#record", label: "record" },
  { href: "/#moments", label: "photos" },
  { href: "/lab", label: "lab" },
  { href: "/books", label: "books" },
  { href: "/blog", label: "blog" },
] as const;

export default function Nav({ overHero = false }: { overHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState("");
  const path = bare(usePathname());
  const { w, to } = useLanguage();

  useEffect(() => {
    if (!overHero) return;
    const ids = ["story", "work", "record", "moments", "contact"];
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight - 90);
      const now = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) < window.innerHeight * 0.45);
      setHere(now.length ? `/#${now[now.length - 1]}` : "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overHero]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const click = (href: string) => (e: MouseEvent) => {
    setOpen(false);
    if (path !== "/" || !href.startsWith("/#")) return;
    e.preventDefault();
    history.replaceState(null, "", to(href));
    goTo(href.slice(1));
  };

  const current = (href: string) => (href === here || (!href.includes("#") && path.startsWith(href)) ? "true" : undefined);

  return (
    <header className={`nav ${overHero && !scrolled && !open ? "nav-clear" : ""} ${overHero ? "nav-fixed" : ""}`}>
      <Link href={to("/")} className="nav-name" onClick={click("/#top")}>
        Asilbek Abdugafforov
      </Link>
      <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>
        {open ? w.nav.close : w.nav.menu}
      </button>
      <nav id="menu" aria-label={w.nav.main} className={open ? "open" : ""}>
        {links.map((l) => (
          <Link key={l.href} href={to(l.href)} onClick={click(l.href)} aria-current={current(l.href)}>
            <span className="ul">{w.nav[l.label]}</span>
          </Link>
        ))}
        <Link href={to("/#contact")} className="btn btn-glass nav-cta" onClick={click("/#contact")}>
          <span className="fy">{w.nav.talk}</span>
        </Link>
      </nav>
      <LanguageMenu />
    </header>
  );
}
