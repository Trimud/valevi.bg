import type { MetadataRoute } from "next";
import { company } from "@/lib/company";

// Crawling stays open so search engines can read the page's noindex tag.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${company.url}/sitemap.xml`,
  };
}
