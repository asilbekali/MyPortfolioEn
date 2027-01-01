import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import CopyLink from "@/components/CopyLink";
import Count from "@/components/Count";
import Footer from "@/components/Footer";
import { Torn, Underline } from "@/components/Ink";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import PostCard from "@/components/PostCard";
import PostMedia from "@/components/PostMedia";
import Wire from "@/components/Wire";
import { formatDate } from "@/lib/date";
import { getPosts } from "@/lib/posts";

export const revalidate = 86400;
export const generateStaticParams = async () => [];

type Props = { params: Promise<{ id: string }> };

const find = cache(async (id: string) => (await getPosts()).find((p) => p.id === id));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find((await params).id);
  if (!post) return { title: "Post not found" };
  const title = post.title || post.body.slice(0, 60) || "Photo";
  const description = post.body.slice(0, 160) || "A post by Asilbek Abdugafforov.";
  const photo = post.media.find((m) => m.type === "photo");
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.id}` },
    openGraph: { title, description, type: "article", ...(photo ? { images: [photo.url] } : {}) },
  };
}

/** Plain text with working links. */
function Text({ text }: { text: string }) {
  return text.split(/\n{2,}/).map((para, i) => (
    <p key={i} data-in>
      {para.split(/(https?:\/\/[^\s<>"]*[^\s<>".,!?;:)])/g).map((piece, n) =>
        n % 2 ? (
          <a key={n} href={piece} target="_blank" rel="noopener noreferrer">
            {piece.replace(/^https?:\/\/(www\.)?/, "")}
          </a>
        ) : (
          piece
        ),
      )}
    </p>
  ));
}

export default async function PostPage({ params }: Props) {
  const post = await find((await params).id);
  if (!post) notFound();

  const others = (await getPosts()).filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div id="page">
      <Motion />
      <Nav />
      <main id="main" className="paper">
        <article className="article wrap">
          <Link className="article-back" href="/blog">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 12H5M11 6l-6 6 6 6" />
            </svg>
            <span className="ul">All posts</span>
          </Link>
          <time className="hand" dateTime={new Date(post.date).toISOString()} data-in>
            <Count>{formatDate(post.date)}</Count>
          </time>
          {post.title && (
            <h1 data-in>
              {post.title}
              <Underline />
            </h1>
          )}
          {post.media.length > 0 && <PostMedia media={post.media} title={post.title} />}
          {post.body && (
            <div className="article-text">
              <Text text={post.body} />
            </div>
          )}
          <div className="article-end">
            <CopyLink />
          </div>
        </article>
        {others.length > 0 && (
          <section className="wrap more-posts" id="more">
            <h2 data-in>
              More posts
              <Underline />
            </h2>
            <ul className={`posts ${others.length < 3 ? "posts-few" : ""}`}>
              {others.map((p) => (
                <li key={p.id} data-in="drop">
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="torn-end">
          <Torn n={4} tone="night" />
        </div>
      </main>
      <Footer />
      <Wire />
    </div>
  );
}
