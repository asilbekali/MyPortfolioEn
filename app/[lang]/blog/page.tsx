import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Glyph from "@/components/Glyph";
import { Torn, Underline } from "@/components/Ink";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import PostList from "@/components/PostList";
import Wire from "@/components/Wire";
import { contact } from "@/data/content";
import { words } from "@/data/words";
import { pick } from "@/lib/lang";
import { alternates, type LangProps } from "@/lib/meta";
import { getPosts } from "@/lib/posts";

export const revalidate = 86400;

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { lang } = await params;
  return { title: words.blog.title[lang], description: words.blog.description[lang], alternates: alternates(lang, "/blog") };
}

export default async function Blog({ params }: LangProps) {
  const w = pick(words, (await params).lang).blog;
  const posts = await getPosts();
  return (
    <div id="page">
      <Motion />
      <Nav />
      <main id="main" className="paper blog">
        <div className="wrap">
          <h1 data-in>
            {w.title}
            <Underline />
          </h1>
          <p className="blog-sub hand" data-in>
            {w.sub}
          </p>
          <div id="posts">
            {posts.length ? (
              <PostList posts={posts} />
            ) : (
              <div className="empty" data-in="drop">
                <span className="tape" />
                <p className="hand">{w.soon}</p>
                <svg className="empty-pen" viewBox="0 0 320 60" aria-hidden="true">
                  <path pathLength={1} d="M6 36c22-34 40-30 36-6s-22 20-8 0 40-26 42-4 10 14 24-4 30-16 30 4 14 14 28-4 32-18 32 2 16 16 32-4 34-16 36 2 18 12 44-8" />
                </svg>
                <p>{w.until}</p>
                <div>
                  <a className="btn btn-line reach-instagram" href={contact.instagram.href} target="_blank" rel="noopener noreferrer">
                    <Glyph name="instagram" />
                    <span className="fy">Instagram</span>
                  </a>
                  <a className="btn btn-line reach-telegram" href={contact.telegram.href} target="_blank" rel="noopener noreferrer">
                    <Glyph name="telegram" />
                    <span className="fy">Telegram</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="torn-end">
          <Torn n={4} tone="night" />
        </div>
      </main>
      <Footer />
      <Wire />
    </div>
  );
}
