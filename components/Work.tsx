import { Fragment } from "react";
import Image from "next/image";
import Count from "@/components/Count";
import { Arrow, Underline } from "@/components/Ink";
import Smaller from "@/components/Smaller";
import { making, partners, projects } from "@/data/content";

const ext = { target: "_blank", rel: "noopener noreferrer" };

function ThLabs() {
  return (
    <>
      <ol className="making">
        {making.map((t, n) => (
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
        <h3 className="hand">TH-Labs works with</h3>
        <ul>
          {partners.map((c) => {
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
        <p className="hand">and more people and companies keep joining</p>
      </div>
    </>
  );
}

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <h2 data-in>
          Things I built
          <Underline />
        </h2>

        {projects.map((p, n) => {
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
                  <a className="shot" data-in href={p.links[0].href} aria-label={`Open ${p.name}`} {...ext}>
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
                      <span className="hand">Look</span>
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
              {n === 0 && <ThLabs />}
            </Fragment>
          );
        })}

        <h3 className="hand smaller-title" data-in>
          and some smaller ones
        </h3>
        <Smaller />
      </div>
    </section>
  );
}
