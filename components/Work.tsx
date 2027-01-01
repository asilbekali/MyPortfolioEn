import { Fragment } from "react";
import Image from "next/image";
import Count from "@/components/Count";
import { Arrow, Underline } from "@/components/Ink";
import Smaller from "@/components/Smaller";
import { making, partners, projects, smaller } from "@/data/content";
import { words } from "@/data/words";
import { pick, type Lang } from "@/lib/lang";

const ext = { target: "_blank", rel: "noopener noreferrer" };

function ThLabs({ lang }: { lang: Lang }) {
  const w = pick(words, lang).work;
  return (
    <>
      <ol className="making">
        {pick(making, lang).map((t, n) => (
          <li key={t} data-in="drop">
            <span className="tape" />
            <b className="hand">{n + 1}</b>
            <p>
              <Count>{t}</Count>
            </p>
          </li>
        ))}
      </ol>
      <div className="today" data-in="drop">
        <span className="tape" />
        <h3 className="hand">{w.partners}</h3>
        <ul>
          {pick(partners, lang).map((c) => {
            const body = (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.logo} alt="" loading="lazy" className={c.flag ? "flag" : undefined} />
                <span className={c.href ? "ul" : undefined}>
                  <Count>{c.name}</Count>
                </span>
              </>
            );
            return (
              <li key={c.name}>
                {c.href ? (
                  <a href={c.href} {...ext}>
                    {body}
                  </a>
                ) : (
                  <div>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
        <p className="hand">{w.more}</p>
      </div>
    </>
  );
}

export default function Work({ lang }: { lang: Lang }) {
  const w = pick(words, lang).work;
  return (
    <section id="work" className="section">
      <div className="wrap">
        <h2 data-in>
          {w.title}
          <Underline />
        </h2>

        {pick(projects, lang).map((p, n) => {
          const shot = (
            <>
              <Image src={p.image} alt={p.alt} width={1904} height={1190} sizes="(min-width: 900px) 58vw, 100vw" />
              {p.note && <span className="hand">{p.note}</span>}
            </>
          );
          return (
            <Fragment key={p.name}>
              <article className={`project ${n % 2 ? "project-flip" : ""}`}>
                {p.links.length ? (
                  <a className="shot" data-in href={p.links[0].href} aria-label={`${w.open} ${p.name}`} {...ext}>
                    {shot}
                  </a>
                ) : (
                  <div className="shot" data-in>
                    {shot}
                  </div>
                )}
                <div className="project-text" data-in>
                  <h3>{p.name}</h3>
                  <p className="role">{p.role}</p>
                  <p className="figure">
                    <b>
                      <Count>{p.number}</Count>
                    </b>
                    <span>
                      <Count>{p.numberText}</Count>
                    </span>
                  </p>
                  <p>{p.text}</p>
                  {p.links.length > 0 && (
                    <div className="proof">
                      <span className="hand">{w.look}</span>
                      <ul>
                        {p.links.map((l) => (
                          <li key={l.href}>
                            <a className="link" href={l.href} {...ext}>
                              <span>{l.label}</span>
                              <Arrow />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
              {n === 0 && <ThLabs lang={lang} />}
            </Fragment>
          );
        })}

        <h3 className="hand smaller-title" data-in>
          {w.smaller}
        </h3>
        <Smaller smaller={pick(smaller, lang)} />
      </div>
    </section>
  );
}
