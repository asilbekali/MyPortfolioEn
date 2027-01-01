"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { bare } from "@/lib/lang";

const MINE = "not-counted";

/** Tells the site that a page was opened. Open the site once with ?me to keep your own visits out. */
export default function Visit() {
  const path = bare(usePathname());
  const last = useRef("");

  useEffect(() => {
    if (last.current === path) return;
    const first = !last.current;
    last.current = path;
    try {
      if (new URLSearchParams(window.location.search).has("me")) localStorage.setItem(MINE, "1");
      if (localStorage.getItem(MINE)) return;
    } catch {
      // Storage can be switched off. Then the visit simply counts.
    }
    fetch("/api/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path, ref: first ? document.referrer : "" }),
      keepalive: true,
    }).catch(() => {});
  }, [path]);

  return null;
}
