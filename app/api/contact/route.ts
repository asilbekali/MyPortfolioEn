import { botToken, ownerId, send } from "@/lib/telegram";

const recent = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX = 4;

function tooMany(ip: string) {
  const now = Date.now();
  const times = (recent.get(ip) || []).filter((t) => now - t < WINDOW);
  times.push(now);
  recent.set(ip, times);
  if (recent.size > 2000) recent.clear();
  return times.length > MAX;
}

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "bad" }, { status: 400 });

  // People never see this field. Only spam bots fill it in.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 80);
  const reply = clean(body.reply, 120);
  const message = clean(body.message, 3000);
  if (!name || !reply || !message) return Response.json({ error: "empty" }, { status: 400 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (tooMany(ip)) return Response.json({ error: "slow" }, { status: 429 });

  if (!botToken() || !ownerId()) return Response.json({ error: "setup" }, { status: 503 });

  try {
    await send(ownerId(), `New message from your website\n\nName: ${name}\nReply to: ${reply}\n\n${message}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact message failed", error);
    return Response.json({ error: "telegram" }, { status: 502 });
  }
}
