"use client";

import { useState } from "react";
import { useLanguage } from "@/components/Language";
import PostCard from "@/components/PostCard";
import type { Post } from "@/lib/posts";

const kinds = ["all", "photos", "videos", "notes"] as const;
type Kind = (typeof kinds)[number];

const kindOf = (p: Post): Kind => (!p.media.length ? "notes" : p.media[0].type === "video" ? "videos" : "photos");

/** All posts, with buttons to see only one kind. The buttons appear when there is something to choose. */
export default function PostList({ posts }: { posts: Post[] }) {
  const w = useLanguage().w.blog;
  const [kind, setKind] = useState<Kind>("all");
  const [touched, setTouched] = useState(false);
  const shown = kind === "all" ? posts : posts.filter((p) => kindOf(p) === kind);
  const there = kinds.filter((k) => k === "all" || posts.some((p) => kindOf(p) === k));

  return (
    <>
      {there.length > 2 && (
        <div className="kinds" role="group" aria-label={w.show}>
          {there.map((k) => (
            <button
              key={k}
              type="button"
              className="chip"
              aria-pressed={k === kind}
              onClick={() => {
                setTouched(true);
                setKind(k);
              }}
            >
              {w.kinds[k]}
            </button>
          ))}
        </div>
      )}
      <ul className={`posts ${shown.length < 3 ? "posts-few" : ""}`}>
        {shown.map((p) =>
          touched ? (
            <li key={`${kind} ${p.id}`} className="is-in swap">
              <PostCard post={p} />
            </li>
          ) : (
            <li key={p.id} data-in="drop">
              <PostCard post={p} />
            </li>
          ),
        )}
      </ul>
    </>
  );
}
