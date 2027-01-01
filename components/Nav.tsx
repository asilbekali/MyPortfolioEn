"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { goTo } from "@/lib/scroll";

const links = [
  { href: "/#story", label: "Story" },
  { href: "/#work", label: "Work" },
  { href: "/#record", label: "Achievements" },
  { href: "/#moments", label: "Photos" },
  { href: "/blog", label: "Blog" },
];

export default function Nav({ overHero = false }: { overHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState("");
  const path = usePathname();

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
    history.replaceState(null, "", href);
    goTo(href.slice(1));
  };

  const current = (href: string) => (href === here || (href === "/blog" && path.startsWith("/blog")) ? "true" : undefined);

  return (
    <header className={`nav ${overHero && !scrolled && !open ? "nav-clear" : ""} ${overHero ? "nav-fixed" : ""}`}>
      <Link href="/" className="nav-name" onClick={click("/#top")}>
        Asilbek Abdugafforov
      </Link>
      <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="menu" aria-label="Main" className={open ? "open" : ""}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={click(l.href)} aria-current={current(l.href)}>
            <span className="ul">{l.label}</span>
          </Link>
        ))}
        <Link href="/#contact" className="btn btn-glass nav-cta" onClick={click("/#contact")}>
          <span className="fy">Let’s talk</span>
        </Link>
      </nav>
    </header>
  );
}
