import type { Metadata } from "next";
import Link from "next/link";
import Count from "@/components/Count";
import Footer from "@/components/Footer";
import { Circle, Underline } from "@/components/Ink";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Sketch from "@/components/Sketch";
import Wire from "@/components/Wire";
import { words } from "@/data/words";
import { localPath, pick } from "@/lib/lang";
import { labForPage } from "@/lib/library";
import { alternates, type LangProps } from "@/lib/meta";

export const revalidate = 86400;

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { lang } = await params;
  return { title: words.lab.title[lang], description: words.lab.description[lang], alternates: alternates(lang, "/lab") };
}

export default async function Lab({ params }: LangProps) {
  const { lang } = await params;
  const w = pick(words, lang).lab;
  return (
    <div id="page">
      <Motion />
      <Nav />
      <main id="main" className="lab">
        <div className="wrap">
          <h1 data-in>
            {w.title}
            <Underline />
          </h1>
          <p className="blog-sub hand" data-in>
            {w.sub}
          </p>
          <ol className="tests" id="lab">
            {pick(await labForPage(), lang).map((e, n) => (
              <li key={`${n} ${e.question}`} data-in="drop">
                <span className="tape" />
                <div className="test-sketch">
                  <Sketch kind={e.sketch} words={w.guess} />
                </div>
                <div className="test-text">
                  <p className="test-n hand">№ {n + 1}</p>
                  <h2>{e.question}</h2>
                  {e.tried && (
                    <>
                      <h3 className="hand">{w.tried}</h3>
                      <p>
                        <Count>{e.tried}</Count>
                      </p>
                    </>
                  )}
                  {e.happened && (
                    <>
                      <h3 className="hand">{w.happened}</h3>
                      <p>{e.happened}</p>
                    </>
                  )}
                  <p className="test-state hand">
                    {e.running ? w.running : w.done}
                    <Circle />
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div className="lab-end" data-in>
            <p className="hand">{w.next}</p>
            <Link className="btn btn-main" href={localPath(lang, "/#contact")}>
              <span className="fy">{w.send}</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <Wire />
    </div>
  );
}
