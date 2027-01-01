import { createHmac } from "node:crypto";
import { getPosts } from "@/lib/posts";
import { botToken } from "@/lib/telegram";

/**
 * Visitor numbers, kept in Redis (Upstash, from the Vercel Marketplace).
 * No cookies and no addresses are stored: a visitor is only a one-way code inside a counter.
 *
 *   stats:views:<day>, stats:views:all        how many pages were opened
 *   stats:people:<day>, stats:people:all      how many different people came
 *   stats:<pages|sources|countries>:<day>     what, from where
 */

type Command = (string | number)[];

const KEEP = 400 * 24 * 60 * 60;

// The names depend on how the store was connected, and may have a prefix.
function redis() {
  const name = Object.keys(process.env).find((k) => /(KV_REST_API|REDIS_REST)_URL$/.test(k));
  const url = name && process.env[name];
  const token = name && process.env[name.replace(/URL$/, "TOKEN")];
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

export const statsReady = () => Boolean(redis());

export async function run(commands: Command[]) {
  const db = redis();
  if (!db) throw new Error("No Redis store");
  const res = await fetch(`${db.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${db.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error(`Redis answered ${res.status}`);
  const rows = (await res.json()) as { result?: unknown; error?: string }[];
  return rows.map((r) => {
    if (r.error) throw new Error(r.error);
    return r.result;
  });
}

/** Reads one saved text for a page. Next.js keeps the answer until something with this tag is saved. */
export async function readKept(key: string, tag: string) {
  const db = redis();
  if (!db) return null;
  const res = await fetch(`${db.url}/get/${encodeURIComponent(key)}`, {
    headers: { Authorization: `Bearer ${db.token}` },
    next: { tags: [tag], revalidate: 86400 },
  });
  if (!res.ok) throw new Error(`Redis answered ${res.status}`);
  return ((await res.json()) as { result: string | null }).result;
}

/** The date in Tashkent, some days ago, as 2027-01-31. */
const day = (ago = 0) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tashkent" }).format(Date.now() - ago * 24 * 60 * 60 * 1000);

export async function countView(v: { path: string; source: string; country: string; ip: string; agent: string }) {
  const person = createHmac("sha256", botToken() || "stats").update(`${v.ip}|${v.agent}`).digest("base64url").slice(0, 16);
  const d = day();
  const lists: Command[] = [
    ["ZINCRBY", `stats:pages:${d}`, 1, v.path],
    ["ZINCRBY", `stats:countries:${d}`, 1, v.country || "?"],
  ];
  if (v.source) lists.push(["ZINCRBY", `stats:sources:${d}`, 1, v.source]);

  await run([
    ["INCR", `stats:views:${d}`],
    ["INCR", "stats:views:all"],
    ["PFADD", `stats:people:${d}`, person],
    ["PFADD", "stats:people:all", person],
    ...lists,
    ...["views", "people", "pages", "countries", "sources"].map((k): Command => ["EXPIRE", `stats:${k}:${d}`, KEEP]),
  ]);
}

const plural = (n: number, one: string, many: string) => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;

function top(raw: unknown, name: (key: string) => string, max = 5) {
  const flat = (raw as string[]) || [];
  const rows: string[] = [];
  for (let i = 0; i < flat.length && rows.length < max; i += 2) rows.push(`${name(flat[i])}: ${Number(flat[i + 1])}`);
  return rows.join("\n");
}

/** The answer to /stats. */
export async function statsText() {
  const days = Array.from({ length: 30 }, (_, n) => day(n));
  const week = days.slice(0, 7);
  const people = (list: string[]) => list.map((d) => `stats:people:${d}`);
  const union = (kind: string): Command => ["ZUNION", 7, ...week.map((d) => `stats:${kind}:${d}`), "WITHSCORES"];

  const [views, allViews, p1, p2, p7, p30, pAll, pages, sources, countries] = await run([
    ["MGET", ...days.map((d) => `stats:views:${d}`)],
    ["GET", "stats:views:all"],
    ["PFCOUNT", ...people(days.slice(0, 1))],
    ["PFCOUNT", ...people(days.slice(1, 2))],
    ["PFCOUNT", ...people(week)],
    ["PFCOUNT", ...people(days)],
    ["PFCOUNT", "stats:people:all"],
    union("pages"),
    union("sources"),
    union("countries"),
  ]);

  const perDay = (views as (string | null)[]).map(Number);
  const sum = (n: number) => perDay.slice(0, n).reduce((a, b) => a + b, 0);
  const line = (title: string, who: unknown, seen: number) =>
    `${title}: ${plural(Number(who), "visitor", "visitors")}, ${plural(seen, "view", "views")}`;

  // Biggest first.
  const sorted = (raw: unknown) => {
    const flat = (raw as string[]) || [];
    const pairs = flat.flatMap((key, i) => (i % 2 ? [] : [[key, flat[i + 1]] as const]));
    return pairs.sort((a, b) => Number(b[1]) - Number(a[1])).flat();
  };

  const posts = await getPosts().catch(() => []);
  const pageName = (path: string) => {
    if (path === "/") return "Home page";
    if (path === "/blog") return "Blog";
    if (path === "/lab") return "Lab";
    if (path === "/books") return "Bookshelf";
    const post = posts.find((p) => `/blog/${p.id}` === path);
    return post ? `Post “${(post.title || post.body || "Photo").slice(0, 40)}”` : "A removed post";
  };
  const land = new Intl.DisplayNames(["en"], { type: "region" });
  const countryName = (code: string) => (/^[A-Z]{2}$/.test(code) ? land.of(code) || code : "Unknown");

  const blocks = [
    `Your website\n\n${[
      line("Today", p1, sum(1)),
      line("Yesterday", p2, perDay[1]),
      line("Last 7 days", p7, sum(7)),
      line("Last 30 days", p30, sum(30)),
      line("All time", pAll, Number(allViews)),
    ].join("\n")}`,
  ];
  const lists = [
    ["Most opened this week", top(sorted(pages), pageName)],
    ["People came from", top(sorted(sources), (s) => s)],
    ["Countries", top(sorted(countries), countryName)],
  ];
  for (const [title, rows] of lists) if (rows) blocks.push(`${title}\n${rows}`);
  return blocks.join("\n\n");
}
