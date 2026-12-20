import type { MetadataRoute } from "next";

import { COMPONENTS } from "@/content/components";
import { DOCS_NAVIGATION } from "@/content/navigation";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = new Set<string>(["/", "/components"]);

  for (const section of DOCS_NAVIGATION) {
    for (const item of section.items) {
      routes.add(item.href);
    }
  }

  for (const component of COMPONENTS) {
    routes.add(`/components/${component.slug}`);
  }

  return Array.from(routes).map((route) => ({
    url: route === "/" ? SITE_URL : `${SITE_URL}${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/components/") ? 0.9 : 0.8,
  }));
}
