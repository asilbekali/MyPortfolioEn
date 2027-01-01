import { createHash, timingSafeEqual } from "node:crypto";

const API = process.env.TELEGRAM_API_URL || "https://api.telegram.org";

export const botToken = () => process.env.TELEGRAM_BOT_TOKEN || "";
export const ownerId = () => process.env.TELEGRAM_OWNER_ID || "";

/** Telegram sends this back with every update, so nobody else can call the webhook. */
export function webhookSecret() {
  return createHash("sha256").update(`webhook:${botToken()}`).digest("hex");
}

export function isFromTelegram(header: string | null) {
  if (!botToken() || !header) return false;
  const a = Buffer.from(header);
  const b = Buffer.from(webhookSecret());
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function call<T = unknown>(method: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(`${API}/bot${botToken()}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const data = (await res.json()) as { ok: boolean; result: T; description?: string };
  if (!data.ok) throw new Error(data.description || `Telegram ${method} failed`);
  return data.result;
}

export const send = (chatId: number | string, text: string) =>
  call("sendMessage", { chat_id: chatId, text, link_preview_options: { is_disabled: true } });

/** The menu beside the message box in the bot. */
export const setMenu = () =>
  call("setMyCommands", {
    commands: [
      { command: "stats", description: "Visitors and views" },
      { command: "post", description: "Publish to the blog" },
      { command: "posts", description: "Open the blog" },
      { command: "delete", description: "Remove a post" },
      { command: "help", description: "How it works" },
    ],
  });

/** Downloads a file that was sent to the bot. Telegram allows bots up to 20 MB. */
export async function download(fileId: string) {
  const file = await call<{ file_path: string }>("getFile", { file_id: fileId });
  const res = await fetch(`${API}/file/bot${botToken()}/${file.file_path}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Telegram did not return the file");
  return {
    bytes: Buffer.from(await res.arrayBuffer()),
    ext: (file.file_path.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, ""),
  };
}

export type TgFile = { file_id: string; file_size?: number; width?: number; height?: number; mime_type?: string };

export type TgMessage = {
  message_id: number;
  date: number;
  from?: { id: number };
  chat: { id: number; type: string };
  text?: string;
  caption?: string;
  media_group_id?: string;
  photo?: TgFile[];
  video?: TgFile;
  animation?: TgFile;
  document?: TgFile;
};
