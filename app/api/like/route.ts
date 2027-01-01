import { countLikes, likesReady, setLike } from "@/lib/likes";

const POST_ID = /^g?\d{1,20}$/;
const PERSON = /^[a-z0-9-]{20,40}$/;

const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const times = (recent.get(ip) || []).filter((t) => now - t < 60_000);
  times.push(now);
  recent.set(ip, times);
  if (recent.size > 2000) recent.clear();
  return times.length > 30;
}

/** /api/like?ids=12,15 gives the number of likes of each post. */
export async function GET(request: Request) {
  if (!likesReady()) return Response.json({ ready: false, counts: {} });
  const ids = (new URL(request.url).searchParams.get("ids") || "").split(",").filter((id) => POST_ID.test(id));
  try {
    return Response.json({ ready: true, counts: await countLikes([...new Set(ids)].slice(0, 200)) });
  } catch (error) {
    console.error("Could not read likes", error);
    return Response.json({ ready: false, counts: {} });
  }
}

export async function POST(request: Request) {
  const from = request.headers.get("sec-fetch-site");
  if (from && from !== "same-origin") return Response.json({ error: "origin" }, { status: 403 });
  const body = (await request.json().catch(() => null)) as { id?: unknown; person?: unknown; on?: unknown } | null;
  const { id, person, on } = body || {};
  if (typeof id !== "string" || !POST_ID.test(id) || typeof person !== "string" || !PERSON.test(person) || typeof on !== "boolean") {
    return Response.json({ error: "bad" }, { status: 400 });
  }
  if (!likesReady()) return Response.json({ error: "setup" }, { status: 503 });
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local")) {
    return Response.json({ error: "slow" }, { status: 429 });
  }
  try {
    return Response.json({ count: await setLike(id, person, on) });
  } catch (error) {
    console.error("Like was not saved", error);
    return Response.json({ error: "store" }, { status: 502 });
  }
}
