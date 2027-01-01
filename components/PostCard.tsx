"use client";

import Link from "next/link";
import Count from "@/components/Count";
import { Underline } from "@/components/Ink";
import { formatDate } from "@/lib/date";
import type { Media, Post } from "@/lib/posts";

const short = (text: string, max: number) => (text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, "")}…` : text);

const Thumb = ({ m }: { m: Media }) =>
  m.type === "video" ? (
    <video src={`${m.url}#t=0.1`} preload="metadata" muted loop playsInline aria-label="Video" />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={m.url} alt="" loading="lazy" width={m.width} height={m.height} />
  );

/** A post as a photo print. An album is a small pile of prints, and a text is a page from a notebook. */
export default function PostCard({ post }: { post: Post }) {
  const [cover, second, third] = post.media;
  const video = (e: { currentTarget: HTMLElement }) => e.currentTarget.querySelector("video");

  return (
    <article className={`post ${cover ? "" : "post-note"}`}>
      <Link
        href={`/blog/${post.id}`}
        onPointerEnter={(e) => e.pointerType === "mouse" && video(e)?.play().catch(() => {})}
        onPointerLeave={(e) => video(e)?.pause()}
      >
        {third && (
          <span className="print print-3">
            <Thumb m={third} />
          </span>
        )}
        {second && (
          <span className="print print-2">
            <Thumb m={second} />
          </span>
        )}
        <span className="print print-1">
          <span className="tape" />
          {cover ? (
            <span className="post-cover">
              <Thumb m={cover} />
              {cover.type === "video" && (
                <svg className="post-play" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              )}
              {post.media.length > 1 && <span className="post-more hand">{post.media.length} pictures</span>}
            </span>
          ) : (
            <span className="post-lines">{short(post.body || post.title, 210)}</span>
          )}
          <span className="post-foot">
            <time className="hand" dateTime={new Date(post.date).toISOString()}>
              <Count>{formatDate(post.date)}</Count>
            </time>
            <h3>
              {post.title || short(post.body, 70) || "A moment"}
              <Underline />
            </h3>
            {cover && post.title && post.body && <span className="post-text">{short(post.body, 110)}</span>}
          </span>
        </span>
      </Link>
    </article>
  );
}
