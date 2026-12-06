import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Array<[string, number]> = [
    ["", 1],
    ["/services", 0.9],
    ["/about", 0.7],
    ["/outsourced-development", 0.7],
    ["/leadership", 0.5],
    ["/contact", 0.9],
    ["/careers", 0.4],
    ["/privacy", 0.3],
    ["/security", 0.5],
    ["/legal", 0.3],
    ["/customer-stories/freightshift", 0.5],
    ["/customer-stories/techxm", 0.5],
  ];
  return [
    ...pages.map(([path, priority]) => ({ url: site.url + path, changeFrequency: "monthly" as const, priority })),
    ...services.map((s) => ({
      url: site.url + "/services/" + s.slug,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
