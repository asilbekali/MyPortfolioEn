/** Likes in the browser. All hearts on a page ask for their numbers together, in one request. */

type State = { ready: boolean; count: number; mine: boolean };

const states = new Map<string, State>();
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((f) => f());

const store = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      // Storage can be switched off. Then a like is remembered until the page is closed.
    }
  },
};

const mine = () => (store.get("liked") || "").split(",").filter(Boolean);

let visitor = "";
function person() {
  visitor ||= store.get("visitor") || "";
  if (!visitor) {
    // randomUUID needs https, and a phone on the local network has only http.
    visitor = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
    store.set("visitor", visitor);
  }
  return visitor;
}

let waiting: string[] = [];
async function load() {
  const ids = waiting;
  waiting = [];
  try {
    const res = await fetch(`/api/like?ids=${ids.join(",")}`, { cache: "no-store" });
    const { ready, counts } = (await res.json()) as { ready: boolean; counts: Record<string, number> };
    const list = mine();
    for (const id of ids) states.set(id, { ready, count: counts[id] || 0, mine: list.includes(id) });
    tell();
  } catch {
    // No numbers, no hearts. The post itself still works.
  }
}

export const likes = {
  get: (id: string) => states.get(id),
  watch: (f: () => void) => {
    listeners.add(f);
    return () => {
      listeners.delete(f);
    };
  },
  ask(id: string) {
    if (waiting.includes(id)) return;
    if (!waiting.length) setTimeout(load);
    waiting.push(id);
  },
  async toggle(id: string) {
    const was = states.get(id);
    if (!was) return;
    const on = !was.mine;
    const put = (s: State) => {
      states.set(id, s);
      store.set("liked", [...mine().filter((x) => x !== id), ...(s.mine ? [id] : [])].join(","));
      tell();
    };
    // Show it at once, and take it back if it could not be saved.
    put({ ready: true, mine: on, count: Math.max(was.count + (on ? 1 : -1), 0) });
    try {
      const res = await fetch("/api/like", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, person: person(), on }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const { count } = (await res.json()) as { count: number };
      if (states.get(id)?.mine === on) put({ ready: true, mine: on, count });
    } catch {
      put(was);
    }
  },
};
