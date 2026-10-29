import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import RemoveIcon from "@mui/icons-material/Remove";
import { Connector, Reveal, ScrollHeading } from "@/components/ui";

type Mark = "yes" | "no" | "some";

const columns = ["Asilbek", "Big agency", "Low-code DIY"];

const rows: [string, Mark, Mark, Mark][] = [
  ["Talk directly to the engineer", "yes", "no", "some"],
  ["First working build in days", "yes", "no", "yes"],
  ["You own the source code", "yes", "some", "no"],
  ["Custom backend & data model", "yes", "yes", "no"],
  ["Scales past the prototype", "yes", "yes", "no"],
  ["Typed end to end (TypeScript)", "yes", "some", "no"],
  ["Admin panel included", "yes", "some", "some"],
  ["No per-seat platform fees", "yes", "yes", "no"],
];

function Cell({ m, strong }: { m: Mark; strong?: boolean }) {
  if (m === "yes")
    return (
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full ${
          strong ? "bg-accent text-white" : "bg-black text-white"
        }`}
      >
        <CheckIcon sx={{ fontSize: 16 }} />
      </span>
    );
  if (m === "some")
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/10 text-black/60">
        <RemoveIcon sx={{ fontSize: 16 }} />
      </span>
    );
  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-black/15 text-black/40">
      <CloseIcon sx={{ fontSize: 14 }} />
    </span>
  );
}

export default function Compare() {
  return (
    <section id="compare" className="mx-auto max-w-[980px] px-4 pt-28 sm:px-6 sm:pt-36">
      <Connector className="mb-10" />
      <ScrollHeading
        text="[Why I'm a Safer,] Smarter Hire"
        className="mb-4 text-center text-[clamp(2.2rem,4.4vw,3.4rem)]"
      />
      <p className="mx-auto mb-14 max-w-md text-center text-[15px] text-ink-soft/70">
        Working software by week one, then improved every week —{" "}
        <span className="font-medium text-black">faster feedback, real ownership, lower risk.</span>
      </p>

      <Reveal className="rim overflow-hidden rounded-[30px] p-2">
      <div className="overflow-hidden rounded-[24px] bg-white">
        <div className="grid grid-cols-[1.6fr_repeat(3,1fr)] items-center gap-2 border-b border-line px-5 py-5 sm:px-8">
          <span />
          {columns.map((c, i) => (
            <span
              key={c}
              className={`text-center text-[13px] font-semibold sm:text-[15px] ${
                i === 0 ? "text-accent" : "text-muted"
              }`}
            >
              {c}
            </span>
          ))}
        </div>
        {rows.map(([label, ...marks]) => (
          <div
            key={label}
            className="grid grid-cols-[1.6fr_repeat(3,1fr)] items-center gap-2 border-b border-line px-5 py-4 last:border-0 sm:px-8"
          >
            <span className="text-[14px] sm:text-[16px]">{label}</span>
            {marks.map((m, i) => (
              <span key={i} className="flex justify-center">
                <Cell m={m} strong={i === 0} />
              </span>
            ))}
          </div>
        ))}
      </div>
      </Reveal>
    </section>
  );
}
