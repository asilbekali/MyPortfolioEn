import Image from "next/image";
import Link from "next/link";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Torn, Underline } from "@/components/Ink";
import Moments from "@/components/Moments";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import PostCard from "@/components/PostCard";
import Record from "@/components/Record";
import Story from "@/components/Story";
import Tech from "@/components/Tech";
import Wire from "@/components/Wire";
import Work from "@/components/Work";
import { chapters, moments, stack } from "@/data/content";
import { words } from "@/data/words";
import { localPath, pick } from "@/lib/lang";
import type { LangProps } from "@/lib/meta";
import { getPostsSafely } from "@/lib/posts";

export const revalidate = 86400;

export default async function Home({ params }: LangProps) {
  const { lang } = await params;
  const w = pick(words, lang);
  const posts = (await getPostsSafely()).slice(0, 2); // The rest are on /blog.

  return (
    <div id="page">
      <Motion />
      <Nav overHero />
      <main id="main">
        <Hero />

        <section className="about" id="about">
          <Torn n={0} tone="paper" />
          <div className="wrap">
            <div className="about-text">
              <h2 data-in>
                {w.about.title}
                <Underline />
              </h2>
              <p className="big" data-in>
                {w.about.text.split("TH-Labs").flatMap((t, i) => (i ? [<span key={i} className="nb">TH-Labs</span>, t] : [t]))}
              </p>
              <Tech names={stack} label={w.about.tools} reveal />
            </div>
            <div className="prints">
              <figure className="photo" data-in="drop">
                <span className="tape" />
                <Image src="/me_goodface.jpg" alt={w.about.stageAlt} width={2312} height={2498} sizes="(min-width: 900px) 34vw, 70vw" />
                <figcaption className="hand">{w.about.stage}</figcaption>
              </figure>
              <figure className="photo" data-in="drop">
                <span className="tape" />
                <Image src="/atwork.jpg" alt={w.about.workAlt} width={900} height={900} sizes="(min-width: 900px) 22vw, 50vw" />
                <figcaption className="hand">{w.about.work}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <Story chapters={pick(chapters, lang)} />

        <div className="paper">
          <Torn n={2} tone="paper" />
          <Work lang={lang} />
          <Record lang={lang} />
          <Moments moments={pick(moments, lang)} />

          {posts.length > 0 && (
            <section className="wrap section" id="blog">
              <div className="head">
                <h2 data-in>
                  {w.blog.title}
                  <Underline />
                </h2>
                <Link className="btn btn-line" href={localPath(lang, "/blog")}>
                  <span className="fy">{w.blog.all}</span>
                </Link>
              </div>
              <ul className="posts posts-few">
                {posts.map((p) => (
                  <li key={p.id} data-in="drop">
                    <PostCard post={p} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <Contact />
      </main>
      <Footer />
      <Wire />
    </div>
  );
}
