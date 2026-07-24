import type { MetadataRoute } from "next";
import { content } from "@/src/content";
import { pathForRoute } from "@/src/lib/i18n";
import { locales } from "@/src/types/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "home",
    "services",
    ...content.lv.services.map(({ id }) => `service:${id}`),
    "projects",
    "about",
    "contacts",
    "costs",
    "faq",
    "privacy",
  ];
  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `https://geologs.lv${pathForRoute(locale, route)}`,
      lastModified: new Date("2026-07-24"),
      changeFrequency: route === "home" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "home" ? 1 : route === "services" || route.startsWith("service:") ? 0.9 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((lang) => [lang, `https://geologs.lv${pathForRoute(lang, route)}`]),
        ),
      },
    })),
  );
}
