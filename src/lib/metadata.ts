import type { Metadata } from "next";
import { site } from "@/config/site";

/** Open Graph settings every page shares. A page's own `openGraph` replaces these, so it spreads them in. */
export const openGraph = { siteName: site.name, locale: "en_GB", type: "website", url: "./" } as const;

/** The picture for pages without one of their own. */
export const defaultShareImage = "/images/old-oak/benefits/shared-dinner.jpg";

/** The picture shown when a page is shared, sized for link previews: the original photos are too big for some apps. */
export const shareImage = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1200&q=75`;

/** The start of some copy, short enough for a search result: whole sentences if they fit, otherwise cut at a word. */
export function summary(copy: string, max = 155) {
  const clean = copy.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sentences = clean.slice(0, max + 1).match(/^.*[.!?](?=\s)/)?.[0];
  if (sentences && sentences.length >= 70) return sentences;
  return `${clean.slice(0, max).replace(/[\s,;:–—-]+\S*$/, "")}…`;
}

/** A page's title and description for search results, and for the card shown when its link is shared. */
export function pageMetadata({ title, description, image }: { title: Metadata["title"]; description: string; image?: string }): Metadata {
  return {
    title,
    description,
    ...(image && { openGraph: { ...openGraph, images: [{ url: shareImage(image) }] } }),
  };
}
