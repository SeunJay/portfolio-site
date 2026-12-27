import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...caseStudies.map(({ slug }) => ({ url: `${siteUrl}/work/${slug}` })),
  ];
}
