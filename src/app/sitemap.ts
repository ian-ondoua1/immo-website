import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getSalles } from "@/lib/api";
import { STATIC_PATHS } from "@/lib/constants";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const salles = await getSalles();
  const paths = [...STATIC_PATHS, ...salles.map((s) => `/salles/${s.slug}`)];

  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency:
        path === "" || path === "/planning" ? ("daily" as const) : ("weekly" as const),
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`])),
      },
    })),
  );
}
