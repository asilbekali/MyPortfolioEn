import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { run, statsReady } from "@/lib/stats";
import { botToken } from "@/lib/telegram";

/**
 * The login of /admin. The name and the password are ADMIN_LOGIN and ADMIN_PASSWORD
 * in the site settings. They must never be written in the code, because the code is public.
 */

const COOKIE = "admin";
const DAYS = 7;
const TRIES = 8;
const WAIT = 15 * 60;

const login = () => process.env.ADMIN_LOGIN || "";
const password = () => process.env.ADMIN_PASSWORD || "";
export const adminReady = () => Boolean(login() && password());

const sign = (text: string) => createHmac("sha256", `admin:${password()}:${botToken()}`).update(text).digest("base64url");

function same(a: string, b: string) {
  const x = Buffer.from(sign(a));
  const y = Buffer.from(sign(b));
  return timingSafeEqual(x, y);
}

export function rightLogin(name: unknown, pass: unknown) {
  if (!adminReady() || typeof name !== "string" || typeof pass !== "string") return false;
  const a = same(name.trim().toLowerCase(), login().toLowerCase());
  const b = same(pass, password());
  return a && b;
}

export async function startSession() {
  const until = String(Date.now() + DAYS * 24 * 60 * 60 * 1000);
  (await cookies()).set(COOKIE, `${until}.${sign(until)}`, {
    httpOnly: true,
    sameSite: "strict",
    secure: Boolean(process.env.VERCEL),
    path: "/",
    maxAge: DAYS * 24 * 60 * 60,
  });
}

export const endSession = async () => (await cookies()).delete(COOKIE);

export async function isAdmin() {
  if (!adminReady()) return false;
  const [until = "", mark = ""] = ((await cookies()).get(COOKIE)?.value || "").split(".");
  return Number(until) > Date.now() && same(mark, sign(until));
}

/** For every request that changes something: signed in, and sent from this site. */
export async function allowed(request: Request) {
  const from = request.headers.get("sec-fetch-site");
  if (from && from !== "same-origin") return false;
  return isAdmin();
}

const here = new Map<string, { n: number; until: number }>();

/** Counts wrong passwords. After 8 in 15 minutes the door stays closed for that address. */
export async function tries(ip: string, add: boolean) {
  const who = `login:${createHmac("sha256", "login").update(ip).digest("base64url").slice(0, 16)}`;
  if (statsReady()) {
    if (!add) return Number((await run([["GET", who]]))[0] || 0) >= TRIES;
    const [n] = await run([
      ["INCR", who],
      ["EXPIRE", who, WAIT],
    ]);
    return Number(n) >= TRIES;
  }
  const now = Date.now();
  const old = here.get(who);
  const kept = old && old.until > now ? old : { n: 0, until: 0 };
  if (add) here.set(who, { n: kept.n + 1, until: now + WAIT * 1000 });
  return (add ? kept.n + 1 : kept.n) >= TRIES;
}
