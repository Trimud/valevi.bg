import type { Metadata } from "next";
import { company, isReady } from "./company";
import { content, type Locale } from "./content";

export function pageMetadata(locale: Locale): Metadata {
  const { title, description, path } = content[locale];
  return {
    metadataBase: new URL(company.url),
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        bg: content.bg.path,
        en: content.en.path,
        "x-default": content.bg.path,
      },
    },
    openGraph: {
      url: path,
      siteName: content[locale].brand,
      locale: locale === "bg" ? "bg_BG" : "en_GB",
      type: "website",
    },
    robots: { index: isReady, follow: isReady },
  };
}
