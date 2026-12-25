import type { MetadataRoute } from "next";
import { company, isReady } from "@/lib/company";
import { content } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isReady) return [];
  const languages = {
    bg: company.url + content.bg.path,
    en: company.url + content.en.path,
  };
  return Object.values(languages).map((url) => ({
    url,
    alternates: { languages },
  }));
}
