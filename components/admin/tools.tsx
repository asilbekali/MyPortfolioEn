"use client";

import { useEffect, useState, type ReactNode } from "react";
import { langNames, langs, type Lang } from "@/lib/lang";
import type { Words } from "@/lib/library";

/** Sends one action to the site. Throws the reason, in words, if it did not work. */
export async function act<T>(action: string, body: object = {}): Promise<T> {
  const res = await fetch("/api/admin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, ...body }),
  }).catch(() => null);
  if (!res) throw new Error("No connection. Check your internet.");
  const data = (await res.json().catch(() => ({}))) as T & { error?: string; login?: boolean };
  if (data.login) window.location.reload();
  if (!res.ok) throw new Error(data.error || (res.status === 413 ? "This is too big to send." : "It did not work. Try again."));
  return data;
}

export const show = (w?: Words) => w?.en || w?.uz || w?.ru || "";

/** One line under the buttons: what is happening, or what went wrong. */
export type Note = { text: string; bad?: boolean } | null;
export const Say = ({ note }: { note: Note }) => (
  <p role="status" className={`say ${note?.bad ? "bad" : ""}`}>
    {note?.text}
  </p>
);

/** Asks once more before it removes something. */
export function Remove({ onYes, children = "Delete" }: { onYes: () => void; children?: string }) {
  const [sure, setSure] = useState(false);
  useEffect(() => {
    if (!sure) return;
    const t = setTimeout(() => setSure(false), 4000);
    return () => clearTimeout(t);
  }, [sure]);
  return (
    <button type="button" className={`quiet ${sure ? "sure" : ""}`} onClick={() => (sure ? onYes() : setSure(true))}>
      {sure ? "Sure? Press again" : children}
    </button>
  );
}

/** Chooses the language you are writing in. A dot shows where there is text already. */
export function Languages({ now, set, filled }: { now: Lang; set: (l: Lang) => void; filled: (l: Lang) => boolean }) {
  return (
    <div className="write-in">
      <div role="group" aria-label="Language">
        {langs.map((l) => (
          <button key={l} type="button" className="chip" aria-pressed={l === now} onClick={() => set(l)}>
            {langNames[l]}
            {filled(l) && <i aria-label="has text" />}
          </button>
        ))}
      </div>
      <p>One language is enough. If Uzbek or Russian is empty, visitors see the English text.</p>
    </div>
  );
}

type FieldProps = { label: string; hint?: string; value?: Words; lang: Lang; rows?: number; max: number; onChange: (w: Words) => void };

export function Field({ label, hint, value, lang, rows = 1, max, onChange }: FieldProps) {
  const other = !value?.[lang] && show(value);
  const common = {
    value: value?.[lang] || "",
    lang,
    maxLength: max,
    placeholder: other ? `${other.slice(0, 90)}` : "",
    onChange: (e: { target: { value: string } }) => onChange({ ...value, [lang]: e.target.value }),
  };
  return (
    <label className="field">
      <b>{label}</b>
      {hint && <small>{hint}</small>}
      {rows > 1 ? <textarea rows={rows} {...common} /> : <input {...common} />}
    </label>
  );
}

/** Warns before the page is closed while something is not saved. */
export function useUnsaved(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const stop = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", stop);
    return () => window.removeEventListener("beforeunload", stop);
  }, [dirty]);
}

type Row = { id: string; title: string; text?: string; picture?: ReactNode };

export function Rows({ rows, onEdit, onMove, onRemove }: { rows: Row[]; onEdit: (id: string) => void; onMove?: (id: string, by: number) => void; onRemove: (id: string) => void }) {
  return (
    <ul className="rows">
      {rows.map((r, n) => (
        <li key={r.id}>
          <button type="button" className="row" onClick={() => onEdit(r.id)}>
            {r.picture && <span className="row-pic">{r.picture}</span>}
            <span>
              <b>{r.title}</b>
              {r.text && <small>{r.text}</small>}
            </span>
          </button>
          <span className="row-do">
            {onMove && (
              <>
                <button type="button" className="quiet" aria-label={`Move ${r.title} up`} disabled={!n} onClick={() => onMove(r.id, -1)}>
                  ↑
                </button>
                <button type="button" className="quiet" aria-label={`Move ${r.title} down`} disabled={n === rows.length - 1} onClick={() => onMove(r.id, 1)}>
                  ↓
                </button>
              </>
            )}
            <Remove onYes={() => onRemove(r.id)} />
          </span>
        </li>
      ))}
    </ul>
  );
}
