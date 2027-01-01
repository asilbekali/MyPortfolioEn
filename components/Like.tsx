"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useLanguage } from "@/components/Language";
import { plural } from "@/lib/lang";
import { likes } from "@/lib/liked";

/** A heart drawn by hand. It fills with ink, and sparks fly. */
export default function Like({ id, big }: { id: string; big?: boolean }) {
  const { lang, w } = useLanguage();
  const state = useSyncExternalStore(likes.watch, () => likes.get(id), () => undefined);

  useEffect(() => likes.ask(id), [id]);

  if (!state?.ready) return null;
  const { count, mine } = state;

  return (
    <div className={`like ${big ? "like-big" : ""}`}>
      {big && <span className="hand">{mine ? w.blog.liked : w.blog.likeIt}</span>}
      <button type="button" aria-pressed={mine} aria-label={`${w.blog.like}, ${count} ${plural(lang, count, w.blog.likes)}`} onClick={() => likes.toggle(id)}>
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <g className="like-sparks">
            {[0, 51, 103, 154, 206, 257, 309].map((a) => (
              <path key={a} d="M24 5V-3" transform={`rotate(${a} 24 25)`} />
            ))}
          </g>
          <path className="like-heart" d="M23.600 40.500C15 34 6.500 27.500 7 18.800 7.400 12 15.500 8.500 20.300 12.400c1.800 1.500 2.900 3.500 3.700 5.400.9-2.600 2.700-5 5.300-6.300 5.600-2.700 12 1.300 12 7.800-.1 8.600-9.400 15.200-17.700 21.200Z" />
        </svg>
        <b className="hand">{count}</b>
      </button>
    </div>
  );
}
