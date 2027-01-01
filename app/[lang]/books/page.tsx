import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { Torn, Underline } from "@/components/Ink";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Shelf from "@/components/Shelf";
import Wire from "@/components/Wire";
import { words } from "@/data/words";
import { pick } from "@/lib/lang";
import { booksForPage } from "@/lib/library";
import { alternates, type LangProps } from "@/lib/meta";

export const revalidate = 86400;

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { lang } = await params;
  return { title: words.books.title[lang], description: words.books.description[lang], alternates: alternates(lang, "/books") };
}

export default async function Books({ params }: LangProps) {
  const { lang } = await params;
  const w = pick(words, lang).books;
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
          <Shelf books={pick(await booksForPage(), lang)} />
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
