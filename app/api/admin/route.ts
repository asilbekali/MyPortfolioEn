import { revalidatePath, revalidateTag } from "next/cache";
import { allowed } from "@/lib/admin";
import { bringBook, findBooks } from "@/lib/find-books";
import { langs } from "@/lib/lang";
import { colours, libraryReady, PART, readList, saveList, type Book, type Experiment, type Words } from "@/lib/library";
import { forgetLikes } from "@/lib/likes";
import { cleanBook, toPages } from "@/lib/pages";
import { removeFolder, removePost, savePost, storageReady, write, type Media } from "@/lib/posts";
import { sketchNames, type SketchName } from "@/lib/sketches";
import { statsReady, statsText } from "@/lib/stats";

export const maxDuration = 60;

type Body = Record<string, unknown>;

class Problem extends Error {}
const need = (ok: unknown, text: string) => {
  if (!ok) throw new Problem(text);
};

const line = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\r/g, "").trim().slice(0, max) : "");

/** Keeps only the languages that have text. */
function words(v: unknown, max: number): Words {
  const from = (v && typeof v === "object" ? v : {}) as Body;
  return Object.fromEntries(langs.map((c) => [c, line(from[c], max)]).filter(([, t]) => t));
}

const newId = () => Date.now().toString(36);
const idOf = (v: unknown) => (typeof v === "string" && /^[a-z0-9-]{1,40}$/.test(v) ? v : "");
const has = (w: Words) => Object.keys(w).length > 0;

function showAgain(kind: "lab" | "books") {
  revalidateTag(`site:${kind}`, { expire: 0 });
  for (const lang of langs) revalidatePath(`/${lang}/${kind}`);
}

function showBlogAgain(post: string) {
  for (const lang of langs) for (const page of ["", "/blog", `/blog/${post}`]) revalidatePath(`/${lang}${page}`);
}

/** Puts a changed thing in its place, or a new one at the end. */
function put<T extends { id: string }>(list: T[], item: T) {
  return list.some((x) => x.id === item.id) ? list.map((x) => (x.id === item.id ? item : x)) : [...list, item];
}

const NO_STORE = "There is no database yet. In Vercel, open Storage, create Upstash for Redis and deploy again.";

const actions: Record<string, (b: Body) => Promise<unknown>> = {
  async saveExperiment(b) {
    need(libraryReady(), NO_STORE);
    const e: Experiment = {
      id: idOf(b.id) || newId(),
      sketch: sketchNames.includes(b.sketch as SketchName) ? (b.sketch as SketchName) : "auto",
      question: words(b.question, 200),
      tried: words(b.tried, 1500),
      happened: words(b.happened, 1500),
      running: b.running === true,
    };
    need(has(e.question), "Write the question first.");
    const list = put(await readList("lab"), e);
    await saveList("lab", list);
    showAgain("lab");
    return { list };
  },

  async saveBook(b) {
    need(libraryReady(), NO_STORE);
    const old = (await readList("books")).find((x) => x.id === b.id);
    const start = Math.floor(Number(b.start));
    const link = line(b.link, 400);
    const book: Book = {
      id: old?.id || idOf(b.id) || newId(),
      title: words(b.title, 160),
      author: words(b.author, 160),
      text: words(b.text, 1500),
      learned: words(b.learned, 1500),
      pages: words(b.pages, 60_000),
      colour: colours.find((c) => c === b.colour) || "red",
      thick: b.thick === true,
      start: start > 1 ? start : undefined,
      link: /^https?:\/\//.test(link) ? link : undefined,
      full: b.removeFull === true ? undefined : old?.full,
    };
    need(has(book.title), "Write the name of the book first.");
    const list = put(await readList("books"), book);
    await saveList("books", list);
    if (old?.full && !book.full) await removeFolder(`blog/media/books/${book.id}/`).catch((e) => console.error(e));
    showAgain("books");
    return { list, id: book.id };
  },

  /** Brings the whole text of a book: from Project Gutenberg, or from a .txt file. */
  async bringBook(b) {
    need(storageReady() && libraryReady(), NO_STORE);
    const books = await readList("books");
    const book = books.find((x) => x.id === b.id);
    need(book, "Save the book first.");

    let text = "";
    if (typeof b.gutenberg === "string" && /^\d{1,7}$/.test(b.gutenberg)) {
      text = await bringBook(b.gutenberg).catch((error: Error) => {
        console.error("Book did not arrive", error);
        const why: Record<string, string> = {
          "no-text": "This book has no text version there. Try another result.",
          "not-free": "This book is there, but it is not free to publish. Try another one.",
          "too-big": "This book is too big.",
        };
        throw new Problem(why[error.message] || "Project Gutenberg does not answer right now. Try again in a few minutes, or use a .txt file.");
      });
    } else text = cleanBook(line(b.file, 4_000_000));

    const pages = toPages(text);
    need(pages.length, "There is no text in it.");
    const v = newId();
    const base = `blog/media/books/${book!.id}/${v}`;
    const parts = Math.ceil(pages.length / PART);
    let address = "";
    for (let n = 0; n < parts; n++) {
      const saved = await write(`${base}/${n}.json`, JSON.stringify(pages.slice(n * PART, (n + 1) * PART)), "application/json");
      if (!n) address = saved.replace(/\/0\.json$/, "");
    }
    const next: Book = { ...book!, full: { base: address, v, parts, total: pages.length } };
    const list = put(books, next);
    await saveList("books", list);
    if (book!.full) await removeFolder(`blog/media/books/${book!.id}/${book!.full.v}/`).catch((e) => console.error(e));
    showAgain("books");
    return { list, total: pages.length };
  },

  async findBooks(b) {
    const q = line(b.query, 120);
    need(q.length > 1, "Write a name first.");
    return {
      found: await findBooks(q).catch((error) => {
        console.error("Search failed", error);
        throw new Problem("The book catalogs do not answer right now. Try again in a minute.");
      }),
    };
  },

  async remove(b) {
    const kind = b.kind === "books" ? "books" : "lab";
    need(libraryReady(), NO_STORE);
    const list = ((await readList(kind)) as { id: string }[]).filter((x) => x.id !== b.id);
    await saveList(kind, list as never);
    if (kind === "books" && idOf(b.id)) await removeFolder(`blog/media/books/${b.id}/`).catch((e) => console.error(e));
    showAgain(kind);
    return { list };
  },

  async move(b) {
    const kind = b.kind === "books" ? "books" : "lab";
    need(libraryReady(), NO_STORE);
    const list = [...((await readList(kind)) as { id: string }[])];
    const from = list.findIndex((x) => x.id === b.id);
    const to = from + (b.by === -1 ? -1 : 1);
    if (from >= 0 && to >= 0 && to < list.length) [list[from], list[to]] = [list[to], list[from]];
    await saveList(kind, list as never);
    showAgain(kind);
    return { list };
  },

  async stats() {
    return { text: statsReady() ? await statsText() : "Visits are counted on the real website, not on this computer." };
  },

  async savePost(b) {
    need(storageReady(), "The blog has no storage yet. In Vercel, open Storage and create a Blob store.");
    const id = typeof b.id === "string" && /^g?\d{1,20}$/.test(b.id) ? b.id : String(Date.now());
    const media: Media[] = (Array.isArray(b.media) ? (b.media as Media[]) : []).slice(0, 20).map((m) => {
      const ok =
        m?.type === "photo" || m?.type === "video"
          ? /^\/api\/blog-media\/g?\d+\/[\w.-]+$/.test(m.url) || /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/blog\/media\/g?\d+\/[\w.-]+$/i.test(m.url)
          : false;
      need(ok, "One of the pictures has a wrong address.");
      const size = (n: unknown, or: number) => (Number(n) > 0 && Number(n) < 20_000 ? Math.round(Number(n)) : or);
      return { type: m.type, url: m.url, width: size(m.width, 1280), height: size(m.height, 960) };
    });
    const title = line(b.title, 160);
    const text = line(b.text, 60_000);
    need(title || text || media.length, "Write something or add a picture first.");
    await savePost(id, { title, text, media });
    showBlogAgain(id);
    return { id };
  },

  async removePost(b) {
    need(typeof b.id === "string" && /^g?\d{1,20}$/.test(b.id), "There is no such post.");
    const id = b.id as string;
    await removePost(id);
    await forgetLikes(id).catch((e) => console.error(e));
    showBlogAgain(id);
    return { ok: true };
  },
};

export async function POST(request: Request) {
  if (!(await allowed(request))) return Response.json({ error: "Please log in again.", login: true }, { status: 401 });
  const body = (await request.json().catch(() => null)) as Body | null;
  const action = typeof body?.action === "string" && Object.hasOwn(actions, body.action) ? actions[body.action] : null;
  if (!body || !action) return Response.json({ error: "Unknown request." }, { status: 400 });
  try {
    return Response.json(await action(body));
  } catch (error) {
    if (error instanceof Problem) return Response.json({ error: error.message }, { status: 400 });
    console.error("Admin action failed", error);
    return Response.json({ error: "It was not saved. Please try again in a minute." }, { status: 502 });
  }
}
