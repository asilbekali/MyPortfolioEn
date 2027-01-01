import { readList } from "@/lib/library";
import { readSaved } from "@/lib/posts";

/** /api/book?id=…&v=…&part=0 gives one part of a whole book. `v` changes with the book, so parts can be kept for long. */
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const part = Number(q.get("part"));
  const book = (await readList("books").catch(() => [])).find((b) => b.id === q.get("id"));
  if (!book?.full || book.full.v !== q.get("v") || !Number.isInteger(part) || part < 0 || part >= book.full.parts) {
    return Response.json({ error: "missing" }, { status: 404 });
  }
  try {
    const pages = await readSaved<string[]>(`${book.full.base}/${part}.json`);
    return Response.json({ pages }, { headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000" } });
  } catch (error) {
    console.error("Could not open a book", error);
    return Response.json({ error: "store" }, { status: 502 });
  }
}
