"use client";

import { useState, type FormEvent } from "react";
import { act, Field, Languages, Rows, Say, show, useUnsaved, type Note } from "@/components/admin/tools";
import type { FoundBook } from "@/lib/find-books";
import type { Lang } from "@/lib/lang";
import type { Book } from "@/lib/library";

const colours = ["red", "ink", "cream", "rust"] as const;

/** Old Russian files are often not in UTF-8. */
async function readText(file: File) {
  const bytes = await file.arrayBuffer();
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder("windows-1251").decode(bytes);
  }
}

function Search({ busy, onUse }: { busy: boolean; onUse: (b: FoundBook) => void }) {
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<FoundBook[] | null>(null);
  const [note, setNote] = useState<Note>(null);

  async function search(e: FormEvent) {
    e.preventDefault();
    setNote({ text: "Looking in the book catalogs" });
    setFound(null);
    try {
      const r = await act<{ found: FoundBook[] }>("findBooks", { query });
      setFound(r.found);
      setNote(r.found.length ? null : { text: "Nothing found. Try the English name, or only the author." });
    } catch (error) {
      setNote({ text: (error as Error).message, bad: true });
    }
  }

  return (
    <div className="search">
      <form onSubmit={search}>
        <label className="field">
          <b>Find a book on the internet</b>
          <small>A name or an author. Books that are free to publish come first, and the site can bring all of their pages.</small>
          <span className="together">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Edison" maxLength={120} enterKeyHint="search" />
            <button type="submit" className="btn btn-line">
              <span className="fy">Find</span>
            </button>
          </span>
        </label>
      </form>
      <Say note={note} />
      {found && found.length > 0 && (
        <ul className="found">
          {found.map((b) => (
            <li key={b.link}>
              <span>
                <b>{b.title}</b>
                <small>{[b.author, b.year].filter(Boolean).join(", ")}</small>
              </span>
              <button type="button" className={`chip ${b.gutenberg ? "free" : ""}`} disabled={busy} onClick={() => onUse(b)}>
                {b.gutenberg ? "Bring all pages" : "Use the name"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Editor({ first, onSaved, onDone }: { first: Book; onSaved: (list: Book[]) => void; onDone: () => void }) {
  const [b, setB] = useState(first);
  const [lang, setLang] = useState<Lang>("en");
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [note, setNote] = useState<Note>(null);
  useUnsaved(dirty);
  const change = (part: Partial<Book>) => {
    setDirty(true);
    setB((v) => ({ ...v, ...part }));
  };

  const work = async (job: () => Promise<void>) => {
    setBusy(true);
    try {
      await job();
    } catch (error) {
      setNote({ text: (error as Error).message, bad: true });
    }
    setBusy(false);
  };

  async function save(book: Book, more: object = {}) {
    const { list } = await act<{ list: Book[] }>("saveBook", { ...book, ...more });
    onSaved(list);
    setB(list.find((x) => x.id === book.id) || book);
    setDirty(false);
  }

  async function bring(from: object) {
    const { list, total } = await act<{ list: Book[]; total: number }>("bringBook", { id: b.id, ...from });
    onSaved(list);
    setB((v) => ({ ...v, full: list.find((x) => x.id === v.id)?.full }));
    setNote({ text: `Done. ${total} pages are on your shelf.` });
  }

  const use = (f: FoundBook) =>
    work(async () => {
      const next: Book = {
        ...b,
        title: { ...b.title, en: f.title },
        author: f.author ? { ...b.author, en: f.author } : b.author,
        link: f.link,
        start: undefined,
      };
      change(next);
      if (!f.gutenberg) return setNote({ text: "The name is filled in. This book is not free to publish, so type your favourite part below." });
      setNote({ text: "Bringing the book. This can take half a minute." });
      await save(next);
      await bring({ gutenberg: f.gutenberg });
    });

  return (
    <div className="edit edit-one">
      <div className="form">
        <Search busy={busy} onUse={use} />
        <Say note={note} />

        <Languages now={lang} set={setLang} filled={(l) => Boolean(b.title[l])} />
        <Field label="Name of the book" value={b.title} lang={lang} max={160} onChange={(title) => change({ title })} />
        <Field label="Author" value={b.author} lang={lang} max={160} onChange={(author) => change({ author })} />
        <Field label="How you met this book" value={b.text} lang={lang} rows={3} max={1500} onChange={(text) => change({ text })} />
        <Field label="What stayed with you" value={b.learned} lang={lang} rows={3} max={1500} onChange={(learned) => change({ learned })} />

        {b.full ? (
          <div className="has-pages">
            <p>
              <b>{b.full.total} pages</b> are on the site.
            </p>
            <label className="field short">
              <b>Open at page</b>
              <input type="number" min={1} max={b.full.total} value={b.start || 1} onChange={(e) => change({ start: Number(e.target.value) })} />
            </label>
            <button
              type="button"
              className="quiet"
              disabled={busy}
              onClick={() =>
                work(async () => {
                  await save({ ...b, start: undefined }, { removeFull: true });
                  setNote({ text: "The pages are removed." });
                })
              }
            >
              Remove these pages
            </button>
          </div>
        ) : (
          <>
            <Field
              label="Pages you type yourself"
              hint="A part you love. Long texts are cut into pages by the site. Write --- on its own line to start a new page."
              value={b.pages}
              lang={lang}
              rows={9}
              max={60000}
              onChange={(pages) => change({ pages })}
            />
            <label className="field file">
              <b>Or take the whole book from a .txt file</b>
              <small>Only books that are free to publish: old ones, or ones you wrote.</small>
              <input
                type="file"
                accept=".txt,text/plain"
                disabled={busy}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (!file) return;
                  void work(async () => {
                    if (file.size > 3_900_000) throw new Error("This file is too big. It can be up to 4 MB.");
                    setNote({ text: "Bringing the book" });
                    await save(b);
                    await bring({ file: await readText(file) });
                  });
                }}
              />
            </label>
          </>
        )}

        <div className="looks">
          <b>How it looks on the shelf</b>
          <div>
            {colours.map((c) => (
              <button key={c} type="button" className={`spine-${c}`} aria-label={c} aria-pressed={b.colour === c} onClick={() => change({ colour: c })} />
            ))}
            <label className="tick">
              <input type="checkbox" checked={Boolean(b.thick)} onChange={(e) => change({ thick: e.target.checked })} />A thick book
            </label>
          </div>
        </div>

        <div className="do">
          <button
            type="button"
            className="btn btn-main"
            disabled={busy}
            onClick={() =>
              work(async () => {
                setNote({ text: "Saving" });
                await save(b);
                onDone();
              })
            }
          >
            <span className="fy">Save</span>
          </button>
          <button type="button" className="btn btn-line" disabled={busy} onClick={onDone}>
            <span className="fy">{dirty ? "Cancel" : "Close"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BooksTab({ first }: { first: Book[] }) {
  const [list, setList] = useState(first);
  const [open, setOpen] = useState<Book | null>(null);
  const [note, setNote] = useState<Note>(null);

  const change = (action: string, body: object) =>
    act<{ list: Book[] }>(action, { kind: "books", ...body })
      .then((r) => setList(r.list))
      .catch((e: Error) => setNote({ text: e.message, bad: true }));

  if (open)
    return (
      <section>
        <h1>{show(open.title) || "New book"}</h1>
        <Editor key={open.id} first={open} onSaved={setList} onDone={() => setOpen(null)} />
      </section>
    );

  return (
    <section>
      <div className="top">
        <h1>Books</h1>
        <button type="button" className="btn btn-main" onClick={() => setOpen({ id: Date.now().toString(36), title: {}, colour: colours[list.length % 4] })}>
          <span className="fy">New book</span>
        </button>
      </div>
      <Say note={note} />
      <Rows
        rows={list.map((b) => ({
          id: b.id,
          title: show(b.title),
          text: [show(b.author), b.full && `${b.full.total} pages`].filter(Boolean).join(", "),
          picture: <i className={`mini spine-${b.colour}`} />,
        }))}
        onEdit={(id) => setOpen(list.find((b) => b.id === id) || null)}
        onMove={(id, by) => change("move", { id, by })}
        onRemove={(id) => change("remove", { id })}
      />
    </section>
  );
}
