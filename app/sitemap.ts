import type { MetadataRoute } from "next";
import { site } from "@/lib/content";
import { services } from "@/lib/services";
import { caseStudies } from "@/lib/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site + "/", priority: 1 },
    ...services.map(({ slug }) => ({ url: site + "/" + slug, priority: 0.9 })),
    ...["/about", "/contact", "/case-studies"].map((path) => ({
      url: site + path,
      priority: 0.7,
    })),
    ...caseStudies.map(({ slug }) => ({
      url: site + "/case-studies/" + slug,
      priority: 0.6,
    })),
  ];
}
