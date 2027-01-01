import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./site.css";
import Visit from "@/components/Visit";
import { siteUrl } from "@/lib/site";

const title = "Asilbek Abdugafforov, software engineer";
const description =
  "Software engineer and founder of TH-Labs. I build software that helps people understand each other.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Asilbek Abdugafforov" },
  description,
  openGraph: { title, description, url: "/", siteName: "Asilbek Abdugafforov", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#0a0605" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <Visit />
      </body>
    </html>
  );
}
