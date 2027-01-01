import { revalidatePath } from "next/cache";
import { forgetLikes } from "@/lib/likes";
import { postExists, removePost, saveMedia, savePart, storageReady, type Media } from "@/lib/posts";
import { langs } from "@/lib/lang";
import { siteUrl } from "@/lib/site";
import { statsReady, statsText } from "@/lib/stats";
import { download, isFromTelegram, ownerId, send, setMenu, type TgFile, type TgMessage } from "@/lib/telegram";

export const maxDuration = 60;

const LIMIT = 20 * 1024 * 1024;
const COMMAND = /^\/post(?:@\w+)?(?:\s+|$)/i;

const HELP = `Send a post like this:

/post My title
The rest of the text

For photos or a video, attach them and write /post and the text in the caption. Several photos at once become one post.

Edit your message in Telegram to change the post.
/posts shows how to find your blog
/delete 123 removes a post
/stats shows your visitors and views

To keep your own visits out of the numbers, open this once on each of your devices:
${siteUrl}/?me`;

function pickMedia(m: TgMessage): { file: TgFile; type: Media["type"] } | null {
  if (m.photo?.length) return { file: m.photo[m.photo.length - 1], type: "photo" };
  if (m.video) return { file: m.video, type: "video" };
  if (m.animation) return { file: m.animation, type: "video" };
  if (m.document?.mime_type?.match(/^image\/(jpeg|png|webp)$/)) return { file: m.document, type: "photo" };
  if (m.document?.mime_type === "video/mp4") return { file: m.document, type: "video" };
  return null;
}

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

async function publish(m: TgMessage, edited: boolean) {
  const raw = (m.text ?? m.caption ?? "").trim();
  const lead = COMMAND.test(raw);
  const post = m.media_group_id ? `g${m.media_group_id}` : String(m.message_id);

  if (!lead) {
    // The other photos of an album come without a caption. Keep them only if
    // the photo with /post has arrived; anything else sent to the bot stays private.
    if (!m.media_group_id) return edited ? null : HELP;
    let found = await postExists(post);
    for (let i = 0; i < 6 && !found; i++) {
      await wait(800);
      found = await postExists(post);
    }
    if (!found) return null;
  }

  const text = raw.replace(COMMAND, "").trim();
  const picked = pickMedia(m);
  if (lead && !text && !picked) return HELP;
  if (picked && (picked.file.file_size ?? 0) > LIMIT) {
    return "This file is larger than 20 MB, and Telegram does not let bots download it. Send a smaller or shorter version.";
  }

  const part = { lead, date: m.date, messageId: m.message_id, text };
  // Save the text first, so the rest of the album can see that this is a post.
  if (lead && m.media_group_id && !edited) await savePart(post, part);

  let media: Media | undefined;
  if (picked) {
    const { bytes, ext } = await download(picked.file.file_id);
    const mime =
      picked.type === "video" ? "video/mp4" : ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
    media = {
      type: picked.type,
      url: await saveMedia(post, m.message_id, ext, bytes, mime),
      width: picked.file.width || 1280,
      height: picked.file.height || 960,
    };
  }
  await savePart(post, { ...part, media });
  refresh(post);

  if (!lead) return null;
  return `${edited ? "Updated" : "Published"}: ${siteUrl}/blog/${post}\n\nTo remove it, send /delete ${post}`;
}

function refresh(post: string) {
  // The real addresses inside app/[lang], so English is /en here.
  for (const lang of langs) for (const page of ["", "/blog", `/blog/${post}`]) revalidatePath(`/${lang}${page}`);
}

export async function POST(request: Request) {
  if (!isFromTelegram(request.headers.get("x-telegram-bot-api-secret-token"))) {
    return new Response("Not allowed", { status: 401 });
  }

  const update = (await request.json()) as { message?: TgMessage; edited_message?: TgMessage };
  const m = update.message ?? update.edited_message;
  if (!m || m.chat.type !== "private" || !m.from) return Response.json({ ok: true });

  const edited = Boolean(update.edited_message);
  const text = (m.text ?? "").trim();
  let reply: string | null = null;

  try {
    if (!ownerId()) {
      reply = `Your Telegram ID is ${m.from.id}.\n\nAdd it to the site settings as TELEGRAM_OWNER_ID, then deploy again. After that, only you can publish.`;
    } else if (String(m.from.id) !== ownerId()) {
      if (!edited) reply = `Hi! To write to Asilbek, use the form on ${siteUrl}/#contact`;
    } else if (/^\/(start|help)\b/i.test(text)) {
      await setMenu().catch(() => {});
      reply = HELP;
    } else if (/^\/stats\b/i.test(text)) {
      reply = statsReady()
        ? await statsText().catch((e) => {
            console.error("Could not read the numbers", e);
            return "I could not read the numbers right now. Please try again in a minute.";
          })
        : "There is no place to keep the numbers yet. In Vercel, open your project, then Storage, create an Upstash for Redis store and deploy again.";
    } else if (/^\/posts\b/i.test(text)) {
      reply = `Your blog: ${siteUrl}/blog\n\nThe number at the end of a post’s address is its number for /delete.`;
    } else if (/^\/delete\b/i.test(text)) {
      const id = text.split(/\s+/)[1] || "";
      if (!/^g?\d+$/.test(id)) reply = "Write the number of the post, like this: /delete 123";
      else if (await removePost(id)) {
        refresh(id);
        await forgetLikes(id).catch((e) => console.error("Likes were not removed", e));
        reply = "Removed from the site.";
      } else reply = "There is no post with this number.";
    } else if (!storageReady()) {
      reply = "The blog has no storage yet. In Vercel, open your project, then Storage, create a public Blob store and deploy again.";
    } else {
      reply = await publish(m, edited);
    }
  } catch (error) {
    console.error("Telegram update failed", error);
    reply = "Something went wrong and the post was not saved. Please send it again.";
  }

  if (reply) await send(m.chat.id, reply).catch((e) => console.error("Could not reply in Telegram", e));
  // Always 200: otherwise Telegram repeats the same message again and again.
  return Response.json({ ok: true });
}
