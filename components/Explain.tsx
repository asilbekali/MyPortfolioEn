"use client";

import { useState } from "react";
import { useLanguage } from "@/components/Language";

/** The generator as an algorithm: four steps that light up one after another. */
export function Steps({ active }: { active: boolean }) {
  const w = useLanguage().w.story;
  const [round, setRound] = useState(0);
  return (
    <div className="steps">
      {/* A new key plays it again, also every time the page comes back. */}
      <ol key={`${active} ${round}`} className={active ? "on" : ""}>
        {w.steps.map((s, n) => (
          <li key={s}>
            <b>{n + 1}</b>
            <span className="hand">{s}</span>
          </li>
        ))}
      </ol>
      <button type="button" className="chip" onClick={() => setRound((v) => v + 1)}>
        {w.replay}
      </button>
    </div>
  );
}

/** Every letter as the 0s and 1s a computer keeps. Visitors can type their own word. */
export function Bits() {
  const w = useLanguage().w.story;
  const [word, setWord] = useState(w.word);
  const letters = [...word.trim()].slice(0, 5);
  return (
    <div className="bits">
      <label>
        {w.type}
        <input value={word} maxLength={5} spellCheck={false} autoComplete="off" onChange={(e) => setWord(e.target.value)} />
      </label>
      <ul>
        {letters.map((c, n) => {
          const code = [...new TextEncoder().encode(c)].map((b) => b.toString(2).padStart(8, "0"));
          return (
            <li key={`${n}${c}`} className={code.length > 1 ? "long" : ""}>
              <b>{c}</b>
              <span>
                {[...code.join(" ")].map((bit, k) => (
                  <i key={k} className={bit === "1" ? "one" : ""} style={{ animationDelay: `${(n * 8 + k) * 0.035}s` }}>
                    {bit}
                  </i>
                ))}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
