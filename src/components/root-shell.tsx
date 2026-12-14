import type { ReactNode } from "react";
import { JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import LenisProvider from "@/lib/lenis";
import { CONTENT, type Locale } from "@/lib/data";
import { personJsonLd } from "@/lib/seo";
import "@/app/globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export default function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={CONTENT[locale].htmlLang} className={`${jetbrainsMono.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale)) }}
        />
        <LenisProvider>{children}</LenisProvider>
        <Analytics />
      </body>
    </html>
  );
}
