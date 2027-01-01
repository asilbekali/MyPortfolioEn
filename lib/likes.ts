import { promises as fs } from "node:fs";
import path from "node:path";
import { run, statsReady } from "@/lib/stats";

/**
 * Likes of blog posts. Every post has a set of visitor codes, so one visitor counts once.
 * They are kept in the same Redis store as the visitor numbers. On your own computer they live in .blog-data.
 */

const FILE = path.join(process.cwd(), ".blog-data", "likes.json");
type Saved = Record<string, string[]>;

const local = () => !statsReady() && !process.env.VERCEL;
export const likesReady = () => statsReady() || local();

const read = async () => JSON.parse(await fs.readFile(FILE, "utf8").catch(() => "{}")) as Saved;
async function save(all: Saved) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(all));
}

const key = (post: string) => `likes:${post}`;

export async function countLikes(posts: string[]): Promise<Record<string, number>> {
  if (!posts.length) return {};
  if (local()) {
    const all = await read();
    return Object.fromEntries(posts.map((p) => [p, all[p]?.length || 0]));
  }
  const counts = await run(posts.map((p) => ["SCARD", key(p)]));
  return Object.fromEntries(posts.map((p, i) => [p, Number(counts[i])]));
}

export async function setLike(post: string, person: string, on: boolean) {
  if (local()) {
    const all = await read();
    const people = new Set(all[post]);
    if (on) people.add(person);
    else people.delete(person);
    await save({ ...all, [post]: [...people] });
    return people.size;
  }
  const [, count] = await run([
    [on ? "SADD" : "SREM", key(post), person],
    ["SCARD", key(post)],
  ]);
  return Number(count);
}

export async function forgetLikes(post: string) {
  if (!likesReady()) return;
  if (local()) {
    const all = await read();
    delete all[post];
    return save(all);
  }
  await run([["DEL", key(post)]]);
}
