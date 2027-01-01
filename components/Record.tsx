import Count from "@/components/Count";
import { Arrow, Circle, Underline } from "@/components/Ink";
import { record, type Entry } from "@/data/content";
import { words } from "@/data/words";
import { pick, type Lang } from "@/lib/lang";

const paths: Record<NonNullable<Entry["icon"]>, string> = {
  trophy: "M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4c0 3 1 4.5 3.5 5M17 6h3c0 3-1 4.5-3.5 5M12 14v4M8 20h8",
  tree: "M12 21v-8M12 16l-3-3M12 14l3-3M12 3a5 5 0 0 1 4.5 7A4 4 0 0 1 15 17H9a4 4 0 0 1-1.5-7A5 5 0 0 1 12 3Z",
  school: "M2 9l10-5 10 5-10 5L2 9ZM6 11.5V17c3.5 2.5 8.5 2.5 12 0v-5.500M22 9v6",
};

export default function Record({ lang }: { lang: Lang }) {
  return (
    <section className="section record" id="record">
      <div className="wrap">
        <h2 data-in>
          {words.record.title[lang]}
          <Underline />
        </h2>
        {pick(record, lang).map((g) => (
          <div className="record-group" key={g.group}>
            <h3 data-in>{g.group}</h3>
            <ul>
              {g.entries.map((e) => (
                <li key={e.title} data-in="pop">
                  <span className="mark">
                    {e.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={e.logo} alt="" loading="lazy" />
                    ) : (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d={paths[e.icon!]} />
                      </svg>
                    )}
                  </span>
                  <div>
                    <h4>
                      {e.href ? (
                        <a className="link link-ink" href={e.href} target="_blank" rel="noopener noreferrer">
                          <span>{e.title}</span>
                          <Arrow />
                        </a>
                      ) : (
                        e.title
                      )}
                    </h4>
                    <p>
                      <Count>{e.text}</Count>
                    </p>
                    {e.result && (
                      <p className="result hand">
                        <Count>{e.result}</Count>
                        <Circle />
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
