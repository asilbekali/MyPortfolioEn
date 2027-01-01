"use client";

import { uploadPresigned } from "@vercel/blob/client";
import { useState } from "react";
import { act, Remove, Rows, Say, useUnsaved, type Note } from "@/components/admin/tools";
import { formatDate } from "@/lib/date";
import type { Media, Post } from "@/lib/posts";

const BIG = 2000;

/** Phone photos are heavy. This makes them small enough for the web, in the browser. */
async function shrink(file: File) {
  const picture = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => {
    throw new Error(`${file.name} cannot be opened here. Save it as JPG first.`);
  });
  const k = Math.min(1, BIG / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(picture.width * k);
  canvas.height = Math.round(picture.height * k);
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#fff";
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.drawImage(picture, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.86));
  if (!blob) throw new Error(`${file.name} cannot be opened here.`);
  return { blob, width: canvas.width, height: canvas.height };
}

const videoSize = (file: File) =>
  new Promise<{ width: number; height: number }>((done) => {
    const v = document.createElement("video");
    const end = (width: number, height: number) => {
      URL.revokeObjectURL(v.src);
      done({ width, height });
    };
    v.onloadedmetadata = () => end(v.videoWidth || 1280, v.videoHeight || 720);
    v.onerror = () => end(1280, 720);
    v.preload = "metadata";
    v.src = URL.createObjectURL(file);
  });

async function sendHere(post: string, n: number, body: Blob, type: string) {
  const res = await fetch(`/api/admin/upload?post=${post}&n=${n}`, { method: "PUT", headers: { "Content-Type": type }, body });
  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!data.url) throw new Error(data.error || "The file was not saved.");
  return data.url;
}

function Editor({ first, bigVideos, onDone }: { first: Post; bigVideos: boolean; onDone: (saved?: Post) => void }) {
  const [p, setP] = useState(first);
  const [note, setNote] = useState<Note>(null);
  const [busy, setBusy] = useState(false);
  useUnsaved(p !== first);

  async function add(files: File[]) {
    setBusy(true);
    try {
      for (const [i, file] of files.entries()) {
        setNote({ text: `Adding ${i + 1} of ${files.length}` });
        const n = Date.now();
        let media: Media;
        if (file.type.startsWith("video/")) {
          const ext = file.type === "video/mp4" ? "mp4" : file.type === "video/quicktime" ? "mov" : "";
          if (!ext) throw new Error("Videos must be MP4 or MOV.");
          if (file.size > 150 * 1024 * 1024) throw new Error("This video is bigger than 150 MB. Make it shorter.");
          const size = await videoSize(file);
          const url = bigVideos
            ? (
                await uploadPresigned(`blog/media/${p.id}/${n}.${ext}`, file, {
                  access: "public",
                  handleUploadUrl: "/api/admin/upload",
                  contentType: file.type,
                  onUploadProgress: (u) => setNote({ text: `Sending the video: ${Math.round(u.percentage)}%` }),
                }).catch((e) => {
                  console.error(e);
                  throw new Error("The video was not sent. Try again, or send it with /post in Telegram.");
                })
              ).url
            : await sendHere(p.id, n, file, file.type);
          media = { type: "video", url, ...size };
        } else {
          const { blob, width, height } = await shrink(file);
          media = { type: "photo", url: await sendHere(p.id, n, blob, "image/jpeg"), width, height };
        }
        setP((v) => ({ ...v, media: [...v.media, media] }));
      }
      setNote({ text: "Added. Press Publish to show it on the site." });
    } catch (error) {
      setNote({ text: (error as Error).message, bad: true });
    }
    setBusy(false);
  }

  async function save() {
    setBusy(true);
    setNote({ text: "Publishing" });
    try {
      await act("savePost", { id: p.id, title: p.title, text: p.body, media: p.media });
      onDone(p);
    } catch (error) {
      setNote({ text: (error as Error).message, bad: true });
      setBusy(false);
    }
  }

  return (
    <div className="edit edit-one">
      <div className="form">
        <label className="field">
          <b>Title</b>
          <input value={p.title} maxLength={160} onChange={(e) => setP({ ...p, title: e.target.value })} />
        </label>
        <label className="field">
          <b>Text</b>
          <small>As long as you like. An empty line starts a new paragraph, and links work by themselves.</small>
          <textarea rows={14} value={p.body} maxLength={60000} onChange={(e) => setP({ ...p, body: e.target.value })} />
        </label>
        <div className="field">
          <b>Photos and videos</b>
          <small>The first one is the cover.</small>
          <ul className="media">
            {p.media.map((m, n) => (
              <li key={m.url}>
                {m.type === "video" ? (
                  <video src={`${m.url}#t=0.1`} muted playsInline preload="metadata" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.url} alt="" />
                )}
                <span>
                  {n > 0 && (
                    <button type="button" className="quiet" onClick={() => setP({ ...p, media: [m, ...p.media.filter((x) => x !== m)] })}>
                      Make it first
                    </button>
                  )}
                  <Remove onYes={() => setP((v) => ({ ...v, media: v.media.filter((x) => x !== m) }))}>Remove</Remove>
                </span>
              </li>
            ))}
            <li>
              <label className="add">
                <input
                  type="file"
                  multiple
                  accept="image/*,video/mp4,video/quicktime"
                  disabled={busy}
                  onChange={(e) => {
                    const files = [...(e.target.files || [])];
                    e.target.value = "";
                    if (files.length) void add(files);
                  }}
                />
                Add photos or a video
              </label>
            </li>
          </ul>
        </div>
        <div className="do">
          <button type="button" className="btn btn-main" disabled={busy} onClick={save}>
            <span className="fy">Publish</span>
          </button>
          <button type="button" className="btn btn-line" onClick={() => onDone()}>
            <span className="fy">Cancel</span>
          </button>
        </div>
        <Say note={note} />
      </div>
    </div>
  );
}

export default function BlogTab({ first, bigVideos }: { first: Post[]; bigVideos: boolean }) {
  const [list, setList] = useState(first);
  const [open, setOpen] = useState<Post | null>(null);
  const [note, setNote] = useState<Note>(null);

  if (open)
    return (
      <section>
        <h1>{list.some((p) => p.id === open.id) ? "Change the post" : "New post"}</h1>
        <Editor
          key={open.id}
          first={open}
          bigVideos={bigVideos}
          onDone={(saved) => {
            if (saved) {
              setList((v) => (v.some((p) => p.id === saved.id) ? v.map((p) => (p.id === saved.id ? saved : p)) : [saved, ...v]));
              setNote({ text: "Published. It is on the site now." });
            }
            setOpen(null);
          }}
        />
      </section>
    );

  return (
    <section>
      <div className="top">
        <h1>Blog</h1>
        <button
          type="button"
          className="btn btn-main"
          onClick={() => {
            const now = Date.now();
            setOpen({ id: String(now), date: now, title: "", body: "", media: [] });
          }}
        >
          <span className="fy">New post</span>
        </button>
      </div>
      <Say note={note} />
      {!list.length && <p>No posts yet. Write the first one.</p>}
      <Rows
        rows={list.map((p) => {
          const photo = p.media.find((m) => m.type === "photo");
          return {
            id: p.id,
            title: p.title || p.body.slice(0, 60) || "Photo",
            text: formatDate(p.date, "en"),
            // eslint-disable-next-line @next/next/no-img-element
            picture: photo ? <img src={photo.url} alt="" /> : <i className="mini note" />,
          };
        })}
        onEdit={(id) => setOpen(list.find((p) => p.id === id) || null)}
        onRemove={(id) =>
          act("removePost", { id })
            .then(() => {
              setList((v) => v.filter((p) => p.id !== id));
              setNote({ text: "Deleted." });
            })
            .catch((e: Error) => setNote({ text: e.message, bad: true }))
        }
      />
    </section>
  );
}
