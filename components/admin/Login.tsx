"use client";

import { useState, type FormEvent } from "react";

const SAY: Record<number, string> = {
  401: "The login or the password is wrong.",
  429: "Too many tries. Wait 15 minutes.",
  503: "ADMIN_LOGIN and ADMIN_PASSWORD are not set yet.",
};

export default function Login({ ready }: { ready: boolean }) {
  const [busy, setBusy] = useState(false);
  const [say, setSay] = useState(ready ? "" : SAY[503]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setSay("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
    }).catch(() => null);
    if (res?.ok) return window.location.reload();
    setSay((res && SAY[res.status]) || "It did not work. Try again in a minute.");
    setBusy(false);
  }

  return (
    <main className="login">
      <form onSubmit={submit}>
        <span className="tape" />
        <h1>Hello again</h1>
        <label>
          Login
          <input name="login" required autoComplete="username" autoCapitalize="none" autoCorrect="off" />
        </label>
        <label>
          Password
          <input name="password" type="password" required autoComplete="current-password" />
        </label>
        <button type="submit" className="btn btn-main" disabled={busy || !ready}>
          <span className="fy">{busy ? "Checking" : "Log in"}</span>
        </button>
        <p role="status" className="say bad">
          {say}
        </p>
      </form>
    </main>
  );
}
