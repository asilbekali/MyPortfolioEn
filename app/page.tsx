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
import { stack } from "@/data/content";
import { getPostsSafely } from "@/lib/posts";

export const revalidate = 86400;

export default async function Home() {
  const posts = (await getPostsSafely()).slice(0, 3);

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
                Hi, I’m Asilbek.
                <Underline />
              </h2>
              <p className="big" data-in>
                I’m a software engineer and the founder of <span className="nb">TH-Labs</span>. I live in Tashkent.
              </p>
              <Tech names={stack} reveal />
            </div>
            <div className="prints">
              <figure className="photo" data-in="drop">
                <span className="tape" />
                <Image src="/me_goodface.jpg" alt="Asilbek on stage" width={2312} height={2498} sizes="(min-width: 900px) 34vw, 70vw" />
                <figcaption className="hand">on stage</figcaption>
              </figure>
              <figure className="photo" data-in="drop">
                <span className="tape" />
                <Image src="/atwork.jpg" alt="Asilbek at his laptop" width={900} height={900} sizes="(min-width: 900px) 22vw, 50vw" />
                <figcaption className="hand">at work</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <Story />

        <div className="paper">
          <Torn n={2} tone="paper" />
          <Work />
          <Record />
          <Moments />

          {posts.length > 0 && (
            <section className="wrap section" id="blog">
              <div className="head">
                <h2 data-in>
                  Blog
                  <Underline />
                </h2>
                <Link className="btn btn-line" href="/blog">
                  <span className="fy">All posts</span>
                </Link>
              </div>
              <ul className={`posts ${posts.length < 3 ? "posts-few" : ""}`}>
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
