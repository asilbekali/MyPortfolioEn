import { promises as fs } from "node:fs";
import path from "node:path";
import { books } from "@/data/books";
import { experiments } from "@/data/lab";
import { langs, type Text } from "@/lib/lang";
import { toPages } from "@/lib/pages";
import { chooseSketch, type SketchName } from "@/lib/sketches";
import { readKept, run, statsReady } from "@/lib/stats";

/**
 * The Lab and the Bookshelf. What you save in /admin is kept in Redis, next to the visitor numbers.
 * Until you save something there, the lists in data/lab.ts and data/books.ts are shown.
 * On your own computer everything is kept in .blog-data.
 */

/** A text that may be written in one language only. */
export type Words = Partial<Text>;

export type Experiment = {
  id: string;
  /** "auto" chooses a drawing by the words in the question. */
  sketch: "auto" | SketchName;
  question: Words;
  tried: Words;
  happened: Words;
  running?: boolean;
};

export const colours = ["red", "ink", "cream", "rust"] as const;

export type Book = {
  id: string;
  title: Words;
  author?: Words;
  /** How you met this book, and what you remember. */
  text?: Words;
  learned?: Words;
  colour: (typeof colours)[number];
  thick?: boolean;
  /** Pages typed by hand. A line with --- starts a new page. */
  pages?: Words;
  /** A whole book that was brought in from the internet or from a file. */
  full?: { base: string; v: string; parts: number; total: number };
  /** The page that opens first, from 1. */
  start?: number;
  link?: string;
};

export type Library = { lab: Experiment[]; books: Book[] };
type Kind = keyof Library;

const defaults: Library = { lab: experiments, books };
const FILE = path.join(process.cwd(), ".blog-data", "site.json");
const local = () => !statsReady() && !process.env.VERCEL;
export const libraryReady = () => statsReady() || local();
const key = (kind: Kind) => `site:${kind}`;

const readLocal = async () => JSON.parse(await fs.readFile(FILE, "utf8").catch(() => "{}")) as Partial<Library>;

/** For /admin: always the newest. */
export async function readList<K extends Kind>(kind: K): Promise<Library[K]> {
  if (local()) return ((await readLocal())[kind] as Library[K]) || defaults[kind];
  if (!statsReady()) return defaults[kind];
  const [saved] = await run([["GET", key(kind)]]);
  return saved ? (JSON.parse(saved as string) as Library[K]) : defaults[kind];
}

/** For the public pages: kept until something changes. */
async function readForPage<K extends Kind>(kind: K): Promise<Library[K]> {
  if (local()) return readList(kind);
  try {
    const saved = await readKept(key(kind), key(kind));
    return saved ? (JSON.parse(saved) as Library[K]) : defaults[kind];
  } catch (error) {
    // While the site is being built there is no older page to keep. Later there is, so the error keeps it.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.error(`Could not read ${kind}`, error);
    return defaults[kind];
  }
}

export async function saveList<K extends Kind>(kind: K, list: Library[K]) {
  if (local()) {
    const all = { ...(await readLocal()), [kind]: list };
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(all, null, 1));
    return;
  }
  await run([["SET", key(kind), JSON.stringify(list)]]);
}

/** Fills the empty languages: English first, then whatever there is. */
export function fill(w?: Words): Text {
  const any = w?.en || w?.uz || w?.ru || "";
  return Object.fromEntries(langs.map((c) => [c, w?.[c] || any])) as Text;
}

export async function labForPage() {
  return (await readForPage("lab")).map((e) => ({
    question: fill(e.question),
    tried: fill(e.tried),
    happened: fill(e.happened),
    running: e.running,
    sketch: e.sketch === "auto" ? sketchOf(e) : e.sketch,
  }));
}

const sketchOf = (e: Experiment) => {
  const all = (w: Words) => Object.values(w).join(" ");
  return chooseSketch(all(e.question), `${all(e.tried)} ${all(e.happened)}`, e.id);
};

export async function booksForPage() {
  return (await readForPage("books")).map((b) => {
    const pages = fill(b.pages);
    return {
      id: b.id,
      title: fill(b.title),
      author: fill(b.author),
      text: fill(b.text),
      learned: fill(b.learned),
      colour: b.colour,
      thick: b.thick,
      own: { en: toPages(pages.en), uz: toPages(pages.uz), ru: toPages(pages.ru) },
      full: b.full && { v: b.full.v, total: b.full.total },
      start: b.start,
      link: b.link,
    };
  });
}

/** How many pages are in one file of a whole book. */
export const PART = 80;
