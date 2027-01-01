import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../site.css";
import "./admin.css";

// Nobody finds this page by searching, and no other page links to it.
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const viewport: Viewport = { themeColor: "#0a0605" };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="admin">{children}</body>
    </html>
  );
}
