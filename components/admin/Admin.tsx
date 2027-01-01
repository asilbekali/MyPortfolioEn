"use client";

import { useEffect, useState } from "react";
import BlogTab from "@/components/admin/BlogTab";
import BooksTab from "@/components/admin/BooksTab";
import LabTab from "@/components/admin/LabTab";
import { act } from "@/components/admin/tools";
import type { Book, Experiment } from "@/lib/library";
import type { Post } from "@/lib/posts";

const tabs = ["Blog", "Lab", "Books", "Visitors"] as const;
type Tab = (typeof tabs)[number];

function Visitors() {
  const [text, setText] = useState("Counting");
  useEffect(() => {
    act<{ text: string }>("stats")
      .then((r) => setText(r.text))
      .catch((e: Error) => setText(e.message));
  }, []);
  return <pre className="numbers">{text}</pre>;
}

export default function Admin({ posts, lab, books, bigVideos }: { posts: Post[]; lab: Experiment[]; books: Book[]; bigVideos: boolean }) {
  const [tab, setTab] = useState<Tab>("Blog");
  return (
    <>
      <header className="bar">
        <nav aria-label="Sections">
          {tabs.map((t) => (
            <button key={t} type="button" aria-current={t === tab ? "page" : undefined} onClick={() => setTab(t)}>
              <span className="ul">{t}</span>
            </button>
          ))}
        </nav>
        <div>
          <a href="/" target="_blank">
            Open the site
          </a>
          <button
            type="button"
            onClick={async () => {
              await fetch("/api/admin/login", { method: "DELETE" });
              window.location.reload();
            }}
          >
            Log out
          </button>
        </div>
      </header>
      {/* Every tab stays alive, so a text you are writing is not lost when you look at another one. */}
      <main className="desk">
        <div hidden={tab !== "Blog"}>
          <BlogTab first={posts} bigVideos={bigVideos} />
        </div>
        <div hidden={tab !== "Lab"}>
          <LabTab first={lab} />
        </div>
        <div hidden={tab !== "Books"}>
          <BooksTab first={books} />
        </div>
        {tab === "Visitors" && (
          <section>
            <h1>Visitors</h1>
            <Visitors />
          </section>
        )}
      </main>
    </>
  );
}
