import type { Metadata } from "next";
import { ImageResponse } from "next/og";
import { CONTENT, SAME_AS, SITE_URL, type Locale } from "@/lib/data";

export const OG_SIZE = { width: 1200, height: 630 };

export function buildMetadata(locale: Locale): Metadata {
  const { meta, path } = CONTENT[locale];
  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: { en: "/", "pt-BR": "/pt", "x-default": "/" },
    },
    openGraph: {
      type: "profile",
      url: path,
      siteName: "Filipe Nunes",
      title: meta.title,
      description: meta.description,
      locale: meta.ogLocale,
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

export function personJsonLd(locale: Locale) {
  const { meta, path } = CONTENT[locale];
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Filipe André Nunes Ramos",
    alternateName: "Filipe Nunes",
    url: new URL(path, SITE_URL).toString(),
    jobTitle: meta.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Uberlândia",
      addressRegion: "MG",
      addressCountry: "BR",
    },
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "UI/UX Design",
      "Motion Design",
      "Figma",
      "MCP",
      "REST APIs",
      "C#",
      "ASP.NET Core",
    ],
    sameAs: SAME_AS,
  };
}

export function renderOgImage(locale: Locale) {
  const { meta, availability } = CONTENT[locale];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#1a1a1a",
          color: "#ffffff",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, color: "rgba(255,255,255,0.8)" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#1DB954" }} />
          {availability.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>FILIPE NUNES</div>
          <div style={{ fontSize: 40, color: "rgba(255,255,255,0.7)" }}>{meta.role}</div>
        </div>
        <div style={{ fontSize: 26, color: "rgba(255,255,255,0.5)" }}>
          REACT — NEXT.JS — TYPESCRIPT — AI DESIGN WITH MCP — filipedev.com.br
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
