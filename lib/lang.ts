/** English lives at /, Uzbek at /uz and Russian at /ru. next.config.ts points / to app/[lang] with "en". */
export const langs = ["en", "uz", "ru"] as const;
export type Lang = (typeof langs)[number];

export const langNames: Record<Lang, string> = { en: "English", uz: "O‘zbekcha", ru: "Русский" };

export const isLang = (v: string): v is Lang => (langs as readonly string[]).includes(v);

/** A text in all three languages. */
export type Text = Record<Lang, string>;
export const l = (en: string, uz: string, ru: string): Text => ({ en, uz, ru });

/** The same shape, with everything that has en, uz and ru replaced by one language. */
export type In<V> = V extends { en: infer X; uz: unknown; ru: unknown }
  ? X
  : V extends readonly (infer I)[]
    ? In<I>[]
    : V extends object
      ? { [K in keyof V]: In<V[K]> }
      : V;

export function pick<V>(value: V, lang: Lang): In<V> {
  if (Array.isArray(value)) return value.map((v) => pick(v, lang)) as In<V>;
  if (value && typeof value === "object") {
    if ("en" in value && "uz" in value && "ru" in value) return value[lang as keyof V] as In<V>;
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, pick(v, lang)])) as In<V>;
  }
  return value as In<V>;
}

/** The address without its language: /uz/blog becomes /blog. */
export const bare = (path: string) => path.replace(/^\/(en|uz|ru)(?=\/|$)/, "") || "/";

/** An address in one language: /blog becomes /uz/blog, or stays /blog in English. */
export const localPath = (lang: Lang, path: string) => {
  if (lang === "en") return path;
  return path === "/" ? `/${lang}` : `/${lang}${path.replace(/^\/(?=#)/, "")}`;
};

/** Picks the right form of a word. Forms are separated by |: one and many, or one, few and many in Russian. */
export function plural(lang: Lang, n: number, forms: string) {
  const f = forms.split("|");
  if (lang === "ru" && f.length === 3) {
    const a = n % 10;
    const b = n % 100;
    return a === 1 && b !== 11 ? f[0] : a > 1 && a < 5 && (b < 12 || b > 14) ? f[1] : f[2];
  }
  return n === 1 ? f[0] : f[f.length - 1];
}
