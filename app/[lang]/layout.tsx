import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import "../site.css";
import { LanguageProvider } from "@/components/Language";
import Visit from "@/components/Visit";
import { words } from "@/data/words";
import { isLang, langs, pick, type Lang } from "@/lib/lang";
import { alternates, shareImage } from "@/lib/meta";
import { siteUrl } from "@/lib/site";

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

export const generateStaticParams = () => langs.map((lang) => ({ lang }));

const LOCALE: Record<Lang, string> = { en: "en_US", uz: "uz_UZ", ru: "ru_RU" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = isLang(raw) ? raw : "en";
  const title = words.title[lang];
  const description = words.description[lang];
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: "%s | Asilbek Abdugafforov" },
    description,
    alternates: alternates(lang, "/"),
    openGraph: { title, description, siteName: "Asilbek Abdugafforov", type: "website", locale: LOCALE[lang], images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}

export const viewport: Viewport = { themeColor: "#0a0605" };

export default async function RootLayout({ children, params }: Props) {
  const { lang: raw } = await params;
  const lang = isLang(raw) ? raw : "en";
  const w = pick(words, lang);
  return (
    <html lang={lang}>
      <body>
        <LanguageProvider value={{ lang, w }}>
          <a className="skip" href="#main">
            {w.skip}
          </a>
          {children}
          <Visit />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
