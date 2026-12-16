import type { MetadataRoute } from "next";
import { CONTACT_PATH, SERVICES_PATH } from "@/lib/content";
import { LEGAL_PAGES, legalHref } from "@/lib/legal";

const SITE_URL = "https://www.zevronstudio.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}${SERVICES_PATH}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}${CONTACT_PATH}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...LEGAL_PAGES.map((page) => ({
      url: `${SITE_URL}${legalHref(page.slug)}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
