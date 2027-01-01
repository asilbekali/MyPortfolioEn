import { promises as fs } from "node:fs";
import path from "node:path";
import { del, list, put } from "@vercel/blob";

/**
 * Blog storage. Every Telegram message becomes one small JSON file, so the
 * photos of an album can arrive at the same time without overwriting each other.
 *
 *   blog/posts/<post>/<message>.json
 *   blog/media/<post>/<message>.<ext>
 *
 * On Vercel the files live in Vercel Blob. On your own computer they live in .blog-data.
 */

export type Media = { type: "photo" | "video"; url: string; width: number; height: number };

type Part = { lead: boolean; date: number; messageId: number; text: string; media?: Media };

export type Post = { id: string; date: number; title: string; body: string; media: Media[] };

const LOCAL = path.join(process.cwd(), ".blog-data");
const onVercelBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

export const storageReady = () => onVercelBlob() || !process.env.VERCEL;

async function write(name: string, body: string | Buffer, contentType: string) {
  if (onVercelBlob()) {
    const blob = await put(name, body, {
      access: "public",
      contentType,
      allowOverwrite: true,
      addRandomSuffix: false,
      cacheControlMaxAge: contentType === "application/json" ? 60 : 31_536_000,
    });
    return blob.url;
  }
  const file = path.join(LOCAL, name);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, body);
  return `/api/blog-media/${name.replace("blog/media/", "")}`;
}

async function names(prefix: string) {
  if (onVercelBlob()) {
    const found: { name: string; url: string }[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix, cursor, limit: 1000 });
      for (const b of page.blobs) found.push({ name: b.pathname, url: `${b.url}?v=${new Date(b.uploadedAt).getTime()}` });
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return found;
  }
  const dir = path.join(LOCAL, prefix);
  const files = await fs.readdir(dir, { recursive: true }).catch(() => [] as string[]);
  return files.filter((f) => path.extname(f)).map((f) => ({ name: `${prefix}${f}`, url: path.join(dir, f) }));
}

const partName = (post: string, messageId: number) => `blog/posts/${post}/${messageId}.json`;

export const savePart = (post: string, part: Part) =>
  write(partName(post, part.messageId), JSON.stringify(part), "application/json");

export const saveMedia = (post: string, messageId: number, ext: string, bytes: Buffer, type: string) =>
  write(`blog/media/${post}/${messageId}.${ext}`, bytes, type);

export const postExists = async (post: string) => (await names(`blog/posts/${post}/`)).length > 0;

export async function removePost(post: string) {
  const files = [...(await names(`blog/posts/${post}/`)), ...(await names(`blog/media/${post}/`))];
  if (!files.length) return false;
  if (onVercelBlob()) await del(files.map((f) => f.url.split("?")[0]));
  else await Promise.all(files.map((f) => fs.unlink(f.url)));
  return true;
}

export async function getPosts(): Promise<Post[]> {
  const files = (await names("blog/posts/")).filter((f) => f.name.endsWith(".json"));
  const groups = new Map<string, Part[]>();

  await Promise.all(
    files.map(async ({ name, url }) => {
      const part = onVercelBlob()
        ? ((await (await fetch(url)).json()) as Part)
        : (JSON.parse(await fs.readFile(url, "utf8")) as Part);
      const id = name.split("/")[2];
      groups.set(id, [...(groups.get(id) || []), part]);
    }),
  );

  const posts: Post[] = [];
  for (const [id, parts] of groups) {
    parts.sort((a, b) => a.messageId - b.messageId);
    const lead = parts.find((p) => p.lead);
    if (!lead) continue;
    const media = parts.flatMap((p) => (p.media ? [p.media] : []));
    if (!lead.text && !media.length) continue;
    const [first = "", ...rest] = lead.text.trim().split("\n");
    // A long first line is a paragraph, not a title.
    const titled = first.length <= 90;
    posts.push({
      id,
      date: lead.date * 1000,
      title: titled ? first : "",
      body: (titled ? rest.join("\n") : lead.text).trim(),
      media,
    });
  }
  return posts.sort((a, b) => b.date - a.date);
}

/** Never lets a storage problem take the home page down. */
export const getPostsSafely = () =>
  getPosts().catch((error) => {
    console.error("Could not read blog posts", error);
    return [] as Post[];
  });

export const formatDate = (ms: number) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Tashkent" }).format(ms);
