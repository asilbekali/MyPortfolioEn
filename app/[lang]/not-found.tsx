"use client";

import Link from "next/link";
import { useLanguage } from "@/components/Language";
import Nav from "@/components/Nav";

export default function NotFound() {
  const { w, to } = useLanguage();
  return (
    <>
      <Nav />
      <main id="main" className="wrap blog">
        <h1>{w.lost.title}</h1>
        <p className="lead">{w.lost.text}</p>
        <p>
          <Link className="btn btn-main" href={to("/")}>
            {w.lost.home}
          </Link>
        </p>
      </main>
    </>
  );
}
