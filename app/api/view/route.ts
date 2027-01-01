import { countView, statsReady } from "@/lib/stats";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|headless|lighthouse|monitor|curl|python|axios/i;
const PAGE = /^\/(lab|books|blog(\/g?\d{1,20})?)?$/;

const recent = new Map<string, number[]>();
/** Nobody reads more than 30 pages a minute. */
function tooMany(ip: string) {
  const now = Date.now();
  const times = (recent.get(ip) || []).filter((t) => now - t < 60_000);
  times.push(now);
  recent.set(ip, times);
  if (recent.size > 2000) recent.clear();
  return times.length > 30;
}

function sourceOf(ref: unknown, own: string) {
  if (typeof ref !== "string" || !ref) return "";
  try {
    const host = new URL(ref).hostname.replace(/^(www|m|l|lm|out)\./, "").toLowerCase();
    return host === own || host.length > 60 ? "" : host;
  } catch {
    return "";
  }
}

export async function POST(request: Request) {
  const done = new Response(null, { status: 204 });
  // Test copies of the site on Vercel don't count.
  if (!statsReady() || process.env.VERCEL_ENV === "preview") return done;

  const h = request.headers;
  const agent = h.get("user-agent") || "";
  if (!agent || BOT.test(agent)) return done;
  const from = h.get("sec-fetch-site");
  if (from && from !== "same-origin") return done;

  const body = (await request.json().catch(() => null)) as { path?: unknown; ref?: unknown } | null;
  const path = typeof body?.path === "string" ? body.path.replace(/(.)\/$/, "$1") : "";
  if (!PAGE.test(path)) return done;

  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (tooMany(ip)) return done;

  const own = (h.get("host") || "").split(":")[0].replace(/^www\./, "");
  const code = h.get("x-vercel-ip-country") || "";
  await countView({ path, source: sourceOf(body?.ref, own), country: /^[A-Z]{2}$/.test(code) ? code : "", ip, agent }).catch((e) =>
    console.error("View was not counted", e),
  );
  return done;
}
