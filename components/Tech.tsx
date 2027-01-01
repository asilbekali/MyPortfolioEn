import type { CSSProperties } from "react";
import Glyph from "@/components/Glyph";
import { colors, type GlyphName } from "@/data/glyphs";

/** Logos in their own colours, from devicon.dev (MIT). Anything else uses a one-colour shape. */
const files: Partial<Record<GlyphName, string>> = {
  TypeScript: "typescript",
  "Node.js": "nodejs",
  NestJS: "nestjs",
  React: "react",
  "Next.js": "nextjs",
  PostgreSQL: "postgresql",
  MongoDB: "mongodb",
  Python: "python",
  Prisma: "prisma",
  "Socket.IO": "socketio",
  Express: "express",
  Vercel: "vercel",
};

export default function Tech({ names, label, reveal }: { names: readonly GlyphName[]; label: string; reveal?: boolean }) {
  return (
    <ul className="tools" aria-label={label}>
      {names.map((n) => (
        <li key={n} data-in={reveal ? "pop" : undefined} style={{ "--brand": colors[n] } as CSSProperties}>
          {files[n] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="glyph" src={`/tech/${files[n]}.svg`} alt="" />
          ) : (
            <Glyph name={n} />
          )}
          {n}
        </li>
      ))}
    </ul>
  );
}
