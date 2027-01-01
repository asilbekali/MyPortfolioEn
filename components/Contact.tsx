"use client";

import { useState, type FormEvent } from "react";
import Glyph from "@/components/Glyph";
import { Torn, Underline } from "@/components/Ink";
import { contact } from "@/data/content";

const ideas = [
  { label: "A project", text: "Hi Asilbek, I have a project for you: " },
  { label: "TH-Labs", text: "Hi Asilbek, I want to try TH-Labs. " },
  { label: "Just saying hi", text: "Hi Asilbek! " },
];

const ways = [
  { name: "Telegram", icon: "telegram", href: contact.telegram.href },
  { name: "Instagram", icon: "instagram", href: contact.instagram.href },
  { name: "Email", icon: "email", href: contact.email.href },
  { name: "GitHub", icon: "github", href: contact.github.href },
  { name: "LinkedIn", icon: "linkedin", href: contact.linkedin.href },
] as const;

type State = "idle" | "sending" | "sent" | "slow" | "failed";

export default function Contact() {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) return setState(res.status === 429 ? "slow" : "failed");
      form.reset();
      setMessage("");
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  return (
    <section className="contact" id="contact">
      <Torn n={3} tone="night" />
      <div className="wrap">
        <div>
          <h2 data-in>
            Let’s talk
            <Underline />
          </h2>
          <ul className="reach">
            {ways.map((w) => (
              <li key={w.name} data-in="pop">
                <a className={`btn btn-glass reach-${w.icon}`} href={w.href} {...(w.icon === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                  <Glyph name={w.icon} />
                  <span className="fy">{w.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} data-in="drop">
          <span className="tape" />
          <div className="ideas">
            {ideas.map((t) => (
              <button key={t.label} type="button" className="chip" onClick={() => setMessage(t.text)}>
                {t.label}
              </button>
            ))}
          </div>
          <label>
            Your message
            <textarea className="hand" name="message" rows={5} required maxLength={3000} value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <div className="two">
            <label>
              Your name
              <input className="hand" name="name" required maxLength={80} autoComplete="name" />
            </label>
            <label>
              Email or Telegram
              <input className="hand" name="reply" required maxLength={120} autoComplete="email" />
            </label>
          </div>
          <label className="trap" aria-hidden="true">
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <button type="submit" className="btn btn-main" disabled={state === "sending"}>
            <span className="fy">{state === "sending" ? "Sending" : "Send message"}</span>
          </button>
          <p className="status" role="status">
            {state === "sent" && "Sent. I’ll write back soon."}
            {state === "slow" && "Too many messages. Try again in 10 minutes."}
            {state === "failed" && (
              <>
                It didn’t send. Message me on <a href={contact.telegram.href}>Telegram</a>.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
