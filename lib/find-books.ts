import { cleanBook } from "@/lib/pages";

/**
 * Finds books on the internet, free of charge and without keys.
 *   Project Gutenberg   about 75,000 old books that are free to publish, with the whole text
 *   Open Library        nearly every book: title, author, year
 */

const GUTENBERG = process.env.GUTENBERG_URL || "https://www.gutenberg.org";
const OPEN_LIBRARY = process.env.OPEN_LIBRARY_URL || "https://openlibrary.org";

export type FoundBook = { title: string; author: string; year?: number; gutenberg?: string; link: string };

const get = (url: string, ms: number) =>
  fetch(url, { cache: "no-store", signal: AbortSignal.timeout(ms), headers: { "User-Agent": "Personal bookshelf (asilbek.xyz)" } });

const unescape = (s: string) =>
  s
    .replace(/<[^>]*>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();

async function fromGutenberg(query: string): Promise<FoundBook[]> {
  const res = await get(`${GUTENBERG}/ebooks/search.opds/?query=${encodeURIComponent(query)}`, 12_000);
  if (!res.ok) throw new Error(`Gutenberg answered ${res.status}`);
  const found: FoundBook[] = [];
  for (const [entry] of (await res.text()).matchAll(/<entry>[\s\S]*?<\/entry>/g)) {
    const id = entry.match(/<id>[^<]*\/ebooks\/(\d+)\.opds<\/id>/)?.[1];
    const title = unescape(entry.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "");
    const who = unescape(entry.match(/<content[^>]*>([\s\S]*?)<\/content>/)?.[1] || "");
    if (id && title) found.push({ title, author: /^\d+ downloads?$/.test(who) ? "" : who, gutenberg: id, link: `https://www.gutenberg.org/ebooks/${id}` });
  }
  return found.slice(0, 12);
}

type Doc = { key: string; title: string; author_name?: string[]; first_publish_year?: number; id_project_gutenberg?: string[] };

async function fromOpenLibrary(query: string): Promise<FoundBook[]> {
  const fields = "key,title,author_name,first_publish_year,id_project_gutenberg";
  const res = await get(`${OPEN_LIBRARY}/search.json?q=${encodeURIComponent(query)}&limit=10&fields=${fields}`, 12_000);
  if (!res.ok) throw new Error(`Open Library answered ${res.status}`);
  const { docs } = (await res.json()) as { docs: Doc[] };
  return docs.map((d) => ({
    title: d.title,
    author: (d.author_name || []).slice(0, 2).join(", "),
    year: d.first_publish_year,
    gutenberg: d.id_project_gutenberg?.[0],
    link: `https://openlibrary.org${d.key}`,
  }));
}

/** Books with the whole text come first. One source may be down; the other still answers. */
export async function findBooks(query: string) {
  const [a, b] = await Promise.allSettled([fromGutenberg(query), fromOpenLibrary(query)]);
  if (a.status === "rejected" && b.status === "rejected") throw new Error(`${a.reason}; ${b.reason}`);
  const free = a.status === "fulfilled" ? a.value : [];
  const all = b.status === "fulfilled" ? b.value : [];
  const seen = new Set(free.map((f) => f.gutenberg));
  return [...free, ...all.filter((x) => !x.gutenberg || !seen.has(x.gutenberg))].sort((x, y) => Number(!x.gutenberg) - Number(!y.gutenberg));
}

/** The whole text of a free book. */
export async function bringBook(id: string) {
  const res = await get(`${GUTENBERG}/cache/epub/${id}/pg${id}.txt`, 30_000);
  if (res.status === 404) throw new Error("no-text");
  if (!res.ok) throw new Error(`Gutenberg answered ${res.status}`);
  const file = await res.text();
  if (file.length > 12_000_000) throw new Error("too-big");
  if (/COPYRIGHTED Project Gutenberg/i.test(file.slice(0, 20_000))) throw new Error("not-free");
  return cleanBook(file);
}
