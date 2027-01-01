import { promises as fs } from "node:fs";
import path from "node:path";

const TYPES: Record<string, string> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", mp4: "video/mp4", mov: "video/quicktime" };

/** Serves blog pictures while you work on your own computer. On Vercel they come from Blob storage. */
export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  if (process.env.VERCEL) return new Response("Not found", { status: 404 });
  const root = path.join(process.cwd(), ".blog-data", "blog", "media");
  const file = path.resolve(root, ...(await params).path);
  const type = TYPES[path.extname(file).slice(1)];
  if (!file.startsWith(root + path.sep) || !type) return new Response("Not found", { status: 404 });
  const bytes = await fs.readFile(file).catch(() => null);
  if (!bytes) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(bytes), { headers: { "Content-Type": type } });
}
