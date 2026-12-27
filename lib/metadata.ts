import type { Metadata } from "next";
import { profile } from "./profile";

type PageMetadata = { title: string; description: string; path: string };

/**
 * Next.js replaces the whole openGraph object between layout and page,
 * so every page builds a full one here. Preview images come from opengraph-image files.
 */
export function pageMetadata({ title, description, path }: PageMetadata): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: profile.name,
      locale: "en",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
