import type { Metadata } from "next";
import localFont from "next/font/local";
import NavigationTracker from "@/components/layout/NavigationTracker";
import { site } from "@/config/site";
import { defaultShareImage, openGraph, shareImage } from "@/lib/metadata";
import "./globals.css";

// Circular Std, self-hosted. Weights match the Figma: Book 450, Medium 500, Bold 700, Black 900.
const circular = localFont({
  variable: "--font-circular",
  src: [
    { path: "./fonts/CircularStd-Book.woff2", weight: "450", style: "normal" },
    { path: "./fonts/CircularStd-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/CircularStd-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/CircularStd-Black.woff2", weight: "900", style: "normal" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "The Collective", template: "%s | The Collective" },
  description: "Co-living homes, co-working spaces and event venues across London. A new way to live, work and play.",
  // Each page's own address ("./" is the current path)
  alternates: { canonical: "./" },
  openGraph: { ...openGraph, images: [{ url: shareImage(defaultShareImage) }] },
  twitter: { card: "summary_large_image" },
  // A portfolio remake of The Collective's site: keep it out of search results (see robots.ts)
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${circular.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {/* Photos start hidden and fade in once loaded (see Photo); without JavaScript, just show them.
            Not in <head>: Netlify adds a comment there, and React then fails to match up a tag of ours */}
        <noscript>
          <style>{"[data-photo] { opacity: 1 !important; }"}</style>
        </noscript>
        {/* Header, <main> and footer come from the route group's layout: (site) or (checkout) */}
        <NavigationTracker />
        {children}
      </body>
    </html>
  );
}
