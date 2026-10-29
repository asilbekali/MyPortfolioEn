import type { Metadata } from "next";
import { Inter, Kode_Mono } from "next/font/google";
import "./globals.css";
import ResponsiveAppBar from "@/components/ResponsiveBar";
import SmoothScroll from "@/components/SmoothScroll";
import { ContactProvider } from "@/components/ContactModal";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/context/context/ThemeContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const kodeMono = Kode_Mono({
  variable: "--font-kode-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Asilbek — Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer building scalable backend systems and modern web apps with Node.js, NestJS, Prisma, React & Next.js.",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${kodeMono.variable} antialiased`}>
        <ThemeProvider>
          <AppRouterCacheProvider>
            <ContactProvider>
              <SmoothScroll />
              <ResponsiveAppBar />
              {children}
            </ContactProvider>
          </AppRouterCacheProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
