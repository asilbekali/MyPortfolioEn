import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { more } from "@/data/projects";
import { Reveal } from "@/components/ui";

const row =
  "group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-black/10 py-5 md:grid-cols-[1fr_1.4fr_1fr_auto]";

export default function ProjectIndex() {
  return (
    <section id="index" className="mx-auto max-w-[1180px] px-4 pt-28 sm:px-6 sm:pt-36">
      <div className="mb-4 border-b border-black/10 pb-5">
        <p className="mono text-[14px] uppercase text-accent">[ More projects ]</p>
      </div>

      <ul>
        {more.map((p, i) => {
          const body = (
            <>
              <span className="text-[clamp(1.5rem,3vw,2rem)] font-medium tracking-[-0.03em] transition-colors group-hover:text-accent">
                {p.title}
              </span>
              <span className="hidden text-[15px] text-ink-soft/70 md:block">{p.description}</span>
              <span className="mono hidden text-[13px] text-muted md:block">{p.stack.join(" · ")}</span>
              {p.live ? (
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition-all group-hover:rotate-45 group-hover:border-black group-hover:bg-black group-hover:text-white">
                  <ArrowOutwardIcon sx={{ fontSize: 18 }} />
                </span>
              ) : (
                <span title="Private client project" className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-muted">
                  <LockOutlinedIcon sx={{ fontSize: 16 }} />
                </span>
              )}
            </>
          );

          return (
            <li key={p.slug}>
              <Reveal delay={i * 0.04}>
                {p.live ? (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className={row}>
                    {body}
                  </a>
                ) : (
                  <div className={row}>{body}</div>
                )}
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
