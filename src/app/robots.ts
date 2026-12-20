import type { MetadataRoute } from "next";

/**
 * /robots.txt. This is a portfolio remake of The Collective's site, so it's kept out of search
 * results: every page is marked noindex (root layout metadata, and an X-Robots-Tag header in
 * next.config.ts). Crawlers are let in so they can see that: blocked here, Google could still list
 * the bare addresses, and LinkedIn and others couldn't show a preview of a shared link.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" } };
}
