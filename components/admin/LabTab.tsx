"use client";

import { useMemo, useState } from "react";
import Sketch from "@/components/Sketch";
import { act, Field, Languages, Rows, Say, show, useUnsaved, type Note } from "@/components/admin/tools";
import { words } from "@/data/words";
import { pick, type Lang } from "@/lib/lang";
import type { Experiment } from "@/lib/library";
import { chooseSketch, sketchNames } from "@/lib/sketches";

const all = (e: Experiment) => [e.question, e.tried, e.happened].map((w) => Object.values(w || {}).join(" "));
const drawing = (e: Experiment) => {
  const [q, t, h] = all(e);
  return e.sketch === "auto" ? chooseSketch(q, `${t} ${h}`, e.id) : e.sketch;
};
const guess = pick(words, "en").lab.guess;

function Editor({ first, onDone }: { first: Experiment; onDone: (list?: Experiment[]) => void }) {
  const [e, setE] = useState(first);
  const [lang, setLang] = useState<Lang>("en");
  const [choosing, setChoosing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<Note>(null);
  const change = (part: Partial<Experiment>) => setE((v) => ({ ...v, ...part }));
  const kind = useMemo(() => drawing(e), [e]);
  useUnsaved(e !== first);

  async function save() {
    setBusy(true);
    setNote({ text: "Saving" });
    try {
      onDone((await act<{ list: Experiment[] }>("saveExperiment", e)).list);
    } catch (error) {
      setNote({ text: (error as Error).message, bad: true });
      setBusy(false);
    }
  }

  return (
    <div className="edit">
      <div className="form">
        <Languages now={lang} set={setLang} filled={(l) => Boolean(e.question[l])} />
        <Field label="Question" hint="Short, like: What happens if I spin this?" value={e.question} lang={lang} max={200} onChange={(question) => change({ question })} />
        <Field label="What I did" value={e.tried} lang={lang} rows={4} max={1500} onChange={(tried) => change({ tried })} />
        <Field label="What happened" value={e.happened} lang={lang} rows={4} max={1500} onChange={(happened) => change({ happened })} />
        <label className="tick">
          <input type="checkbox" checked={Boolean(e.running)} onChange={(x) => change({ running: x.target.checked })} />
          It is still running
        </label>
        <div className="do">
          <button type="button" className="btn btn-main" disabled={busy} onClick={save}>
            <span className="fy">Save</span>
          </button>
          <button type="button" className="btn btn-line" onClick={() => onDone()}>
            <span className="fy">Cancel</span>
          </button>
        </div>
        <Say note={note} />
      </div>
      <aside>
        <div className="sheet-preview">
          <Sketch key={kind} kind={kind} words={guess} />
        </div>
        <p>{e.sketch === "auto" ? "The site chose this animation by your words. It changes while you write." : "You chose this animation."}</p>
        <div className="do">
          <button type="button" className="chip" aria-pressed={choosing} onClick={() => setChoosing((v) => !v)}>
            Choose another
          </button>
          {e.sketch !== "auto" && (
            <button type="button" className="chip" onClick={() => change({ sketch: "auto" })}>
              Let the site choose
            </button>
          )}
        </div>
        {choosing && (
          <div className="drawings">
            {sketchNames.map((n) => (
              <button key={n} type="button" aria-label={n} aria-pressed={n === kind} onClick={() => change({ sketch: n })}>
                <Sketch kind={n} words={guess} />
              </button>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}

export default function LabTab({ first }: { first: Experiment[] }) {
  const [list, setList] = useState(first);
  const [open, setOpen] = useState<Experiment | null>(null);
  const [note, setNote] = useState<Note>(null);

  const change = (action: string, body: object) =>
    act<{ list: Experiment[] }>(action, { kind: "lab", ...body })
      .then((r) => setList(r.list))
      .catch((e: Error) => setNote({ text: e.message, bad: true }));

  if (open)
    return (
      <section>
        <h1>{show(open.question) || "New experiment"}</h1>
        <Editor
          key={open.id}
          first={open}
          onDone={(next) => {
            if (next) {
              setList(next);
              setNote({ text: "Saved. It is on the site now." });
            }
            setOpen(null);
          }}
        />
      </section>
    );

  return (
    <section>
      <div className="top">
        <h1>Lab</h1>
        <button type="button" className="btn btn-main" onClick={() => setOpen({ id: Date.now().toString(36), sketch: "auto", question: {}, tried: {}, happened: {} })}>
          <span className="fy">New experiment</span>
        </button>
      </div>
      <Say note={note} />
      <Rows
        rows={list.map((e, n) => ({ id: e.id, title: `${n + 1}. ${show(e.question)}`, text: e.running ? "still running" : "done", picture: <Sketch kind={drawing(e)} words={guess} /> }))}
        onEdit={(id) => setOpen(list.find((e) => e.id === id) || null)}
        onMove={(id, by) => change("move", { id, by })}
        onRemove={(id) => change("remove", { id })}
      />
    </section>
  );
}
