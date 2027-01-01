"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Arrow, Underline } from "@/components/Ink";
import { useLanguage } from "@/components/Language";
import Reader from "@/components/Reader";
import type { In } from "@/lib/lang";
import type { booksForPage } from "@/lib/library";

type ShelfBook = In<Awaited<ReturnType<typeof booksForPage>>[number]>;

/** Heights of the spines, so the row looks like real books. */
const heights = [96, 84, 90, 78, 93, 87, 81];

/** Books on a shelf, lit by a flashlight. The one you take opens below. */
export default function Shelf({ books }: { books: ShelfBook[] }) {
  const { w, to } = useLanguage();
  const [i, setI] = useState(0);
  const b = books[i];

  return (
    <div id="shelf">
      <ul className="shelf" data-in="open" aria-label={w.books.tap}>
        {books.map((book, n) => (
          <li key={book.id}>
            <button
              type="button"
              className={`spine spine-${book.colour} ${book.thick ? "spine-thick" : ""}`}
              style={{ "--h": `${heights[n % heights.length]}%` } as CSSProperties}
              aria-pressed={n === i}
              onClick={() => setI(n)}
            >
              <span>{book.title}</span>
            </button>
          </li>
        ))}
        <li className="torchlight" aria-hidden="true">
          <i />
          <svg viewBox="0 0 220 70">
            <path className="torch-glass" d="M4 6q-8 29 0 58" />
            <path className="torch-head" d="M6 4h26l20 13v36L32 66H6Z" />
            <path className="torch-body" d="M52 19h150q12 0 12 16t-12 16H52Z" />
            <path className="torch-grip" d="M78 19v32M90 19v32M102 19v32M114 19v32" />
            <rect className="torch-button" x="136" y="12" width="26" height="9" rx="3" />
          </svg>
        </li>
      </ul>

      {b && (
        <article className="chosen" key={b.id}>
          <div className={`about-book ${b.text && b.learned ? "about-book-two" : ""}`}>
            <div>
              <h2>
                {b.title}
                <Underline />
              </h2>
              {b.author && <p className="role">{b.author}</p>}
              {b.text && <p className="about-book-text">{b.text}</p>}
              {b.link && (
                <a className="link" href={b.link} target="_blank" rel="noopener noreferrer">
                  <span>{w.books.source}</span>
                  <Arrow />
                </a>
              )}
            </div>
            {b.learned && (
              <div>
                <h3 className="hand">{w.books.learned}</h3>
                <p className="about-book-text">{b.learned}</p>
              </div>
            )}
          </div>
          {(b.full || b.own.length > 0) && <Reader id={b.id} own={b.own} full={b.full} start={b.start} />}
        </article>
      )}

      <div className="shelf-end" data-in>
        <p className="hand">{w.books.more}</p>
        <Link className="btn btn-line" href={to("/#contact")}>
          <span className="fy">{w.books.advise}</span>
        </Link>
      </div>
    </div>
  );
}
