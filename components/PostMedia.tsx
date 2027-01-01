"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/components/Language";
import type { Media } from "@/lib/posts";
import { holdScroll } from "@/lib/scroll";

/** The pictures of a post, taped to the page. A click makes a photo big. */
export default function PostMedia({ media, title }: { media: Media[]; title: string }) {
  const { w } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const photos = media.filter((m) => m.type === "photo");
  const [i, setI] = useState(0);
  const big = photos[i];
  const step = (n: number) => setI((v) => (v + n + photos.length) % photos.length);

  return (
    <div className={`sheet ${media.length > 1 ? "sheet-many" : ""}`}>
      {media.map((m) => (
        <figure key={m.url} className={`photo ${m.height > m.width ? "tall" : ""}`} data-in="drop">
          <span className="tape" />
          {m.type === "video" ? (
            <video src={m.url} controls playsInline preload="metadata" style={{ aspectRatio: `${m.width}/${m.height}` }} />
          ) : (
            <button
              type="button"
              aria-label={w.photos.bigger}
              onClick={() => {
                setI(photos.indexOf(m));
                dialog.current?.showModal();
                holdScroll(true);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.url} alt={title} width={m.width} height={m.height} />
            </button>
          )}
        </figure>
      ))}

      {big && (
        <dialog
          ref={dialog}
          className="viewer"
          aria-label={w.photos.one}
          data-lenis-prevent
          onClose={() => holdScroll(false)}
          onClick={(e) => e.target === dialog.current && dialog.current.close()}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <div className="photo viewer-photo" key={big.url}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={big.url} alt={title} width={big.width} height={big.height} />
          </div>
          <div className="viewer-bar">
            {photos.length > 1 && (
              <>
                <button type="button" className="btn btn-glass" onClick={() => step(-1)}>
                  <span className="fy">{w.back}</span>
                </button>
                <button type="button" className="btn btn-glass" onClick={() => step(1)}>
                  <span className="fy">{w.next}</span>
                </button>
              </>
            )}
            <button type="button" className="btn btn-main" onClick={() => dialog.current?.close()}>
              <span className="fy">{w.close}</span>
            </button>
          </div>
        </dialog>
      )}
    </div>
  );
}
