import type { Lang } from "@/lib/lang";

// Written out here, because browsers do not agree on Uzbek month names.
const months: Record<Lang, string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
};

const TASHKENT = 5 * 60 * 60 * 1000;

export function formatDate(ms: number, lang: Lang) {
  const d = new Date(ms + TASHKENT);
  const month = months[lang][d.getUTCMonth()];
  return lang === "uz" ? `${d.getUTCDate()}-${month}, ${d.getUTCFullYear()}` : `${d.getUTCDate()} ${month} ${d.getUTCFullYear()}`;
}
