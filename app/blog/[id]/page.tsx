import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { formatDate, getPosts } from "@/lib/posts";

export const revalidate = 3600;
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
    <p key={i}>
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

  return (
    <>
      <Nav />
      <main id="main" className="article">
        <Link className="link" href="/blog">
          All posts
        </Link>
        <time dateTime={new Date(post.date).toISOString()}>{formatDate(post.date)}</time>
        {post.title && <h1>{post.title}</h1>}
        {post.media.map((m) =>
          m.type === "video" ? (
            <video key={m.url} src={m.url} controls playsInline preload="metadata" style={{ aspectRatio: `${m.width}/${m.height}` }} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={m.url} src={m.url} alt={post.title} width={m.width} height={m.height} />
          ),
        )}
        {post.body && <Text text={post.body} />}
      </main>
      <Footer plain />
    </>
  );
}
