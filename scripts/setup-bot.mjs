// Connects your Telegram bot to the site.
// Usage:  npm run bot:setup -- https://your-site.com
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const token = process.env.TELEGRAM_BOT_TOKEN;
const site = (process.argv[2] || process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");

if (!token) {
  console.error("TELEGRAM_BOT_TOKEN is missing. Put it in .env.local first.");
  process.exit(1);
}
if (!site.startsWith("https://")) {
  console.error("Give the address of your published site, for example:\n  npm run bot:setup -- https://my-portfolio-en-zeta.vercel.app");
  process.exit(1);
}

const api = process.env.TELEGRAM_API_URL || "https://api.telegram.org";
const call = async (method, body) => {
  const res = await fetch(`${api}/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(`${method}: ${data.description}`);
};

try {
  await call("setWebhook", {
    url: `${site}/api/telegram`,
    secret_token: createHash("sha256").update(`webhook:${token}`).digest("hex"),
    allowed_updates: ["message", "edited_message"],
    drop_pending_updates: true,
  });
  await call("setMyCommands", {
    commands: [
      { command: "stats", description: "Visitors and views" },
      { command: "post", description: "Publish to the blog" },
      { command: "posts", description: "Open the blog" },
      { command: "delete", description: "Remove a post" },
      { command: "help", description: "How it works" },
    ],
  });
  console.log(`Done. The bot now sends updates to ${site}/api/telegram`);
  console.log("Open the bot in Telegram and press Start.");
} catch (error) {
  console.error("Could not connect the bot.", error.message);
  process.exit(1);
}
