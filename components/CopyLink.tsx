"use client";

import { useState } from "react";
import { useLanguage } from "@/components/Language";

export default function CopyLink() {
  const { w } = useLanguage();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-line"
      onClick={async () => {
        await navigator.clipboard.writeText(window.location.href).catch(() => {});
        setDone(true);
        setTimeout(() => setDone(false), 2000);
      }}
    >
      <span className="fy" aria-live="polite">
        {done ? w.blog.copied : w.blog.copy}
      </span>
    </button>
  );
}
