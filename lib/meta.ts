import { langs, localPath, type Lang } from "@/lib/lang";

/** Tells search engines that a page exists in three languages. */
export const alternates = (lang: Lang, path: string) => ({
  canonical: localPath(lang, path),
  languages: { ...Object.fromEntries(langs.map((c) => [c, localPath(c, path)])), "x-default": path },
});

export type LangProps = { params: Promise<{ lang: Lang }> };

/** The picture that Telegram and others show beside a link. */
export const shareImage = { url: "/share.jpg", width: 1200, height: 630, alt: "Painting of a boy watching a spark on an old generator, with the words: It shocked me. So I asked why." };
