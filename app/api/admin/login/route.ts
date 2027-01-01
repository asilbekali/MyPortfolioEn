import { adminReady, endSession, rightLogin, startSession, tries } from "@/lib/admin";

export async function POST(request: Request) {
  const from = request.headers.get("sec-fetch-site");
  if (from && from !== "same-origin") return Response.json({ error: "origin" }, { status: 403 });
  if (!adminReady()) return Response.json({ error: "setup" }, { status: 503 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  try {
    if (await tries(ip, false)) return Response.json({ error: "slow" }, { status: 429 });
    const body = (await request.json().catch(() => null)) as { login?: unknown; password?: unknown } | null;
    if (!rightLogin(body?.login, body?.password)) {
      await tries(ip, true);
      return Response.json({ error: "wrong" }, { status: 401 });
    }
  } catch (error) {
    // If wrong passwords cannot be counted, nobody gets in.
    console.error("Login is not possible right now", error);
    return Response.json({ error: "store" }, { status: 502 });
  }
  await startSession();
  return Response.json({ ok: true });
}

export async function DELETE() {
  await endSession();
  return Response.json({ ok: true });
}
