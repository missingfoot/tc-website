"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Delay between blocks that come into view together, and the most any of them waits (ms). */
const STAGGER = 90;
const MAX_DELAY = 450;
/** Longer than the longest reveal in globals.css (1.2s), after which its attribute is cleared (ms). */
const CLEAR_AFTER = 1400;
/** Only a carousel's first slides are animated: the rest start off the side of the screen. */
const MAX_SLIDES = 8;

// Set by the browser's back and forward buttons: a page you've already read shows at once
let wentBack = false;

/**
 * Fades blocks in as they're scrolled to, once each. Mounted once in the main site's layout; blocks
 * opt in with an attribute, so they can stay server components (the motion is in globals.css):
 * - `data-reveal`: rises gently into place (text, cards)
 * - `data-reveal="image"`: settles from slightly enlarged (a photo's frame)
 * - `data-reveal="children"`: its children rise one after another (a carousel's slides)
 *
 * Put it on an element with no opacity or transform transition of its own. Only blocks still below
 * the screen are ever hidden, and only once this runs: what's on screen never flashes, and without
 * JavaScript (or with reduced motion) everything simply shows. Scrolling itself is left alone.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const onPopState = () => {
      wentBack = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const skip = wentBack;
    wentBack = false;
    if (skip || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers = new Set<ReturnType<typeof setTimeout>>();
    const waiting = new Map<Element, HTMLElement[]>();

    const observer = new IntersectionObserver(
      (entries) => {
        // Blocks arriving together (a heading and its text, a row of cards) follow one another
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          for (const el of waiting.get(entry.target) ?? []) {
            // Blocks jumped past don't hold up the ones on screen
            const delay = entry.boundingClientRect.bottom < 0 ? 0 : Math.min(order++ * STAGGER, MAX_DELAY);
            el.style.setProperty("--reveal-delay", `${delay}ms`);
            el.dataset.revealState = "in";
            const timer = setTimeout(() => {
              timers.delete(timer);
              clear(el);
            }, delay + CLEAR_AFTER);
            timers.add(timer);
          }
          waiting.delete(entry.target);
        }
      },
      // Starts a little after a block's top edge appears. Anything above the screen counts as
      // reached, so jumping down the page never leaves hidden blocks behind.
      { rootMargin: "1000000px 0px -8% 0px" },
    );

    for (const block of document.querySelectorAll<HTMLElement>("main [data-reveal]")) {
      if (block.getBoundingClientRect().top < window.innerHeight) continue;
      const targets = block.dataset.reveal === "children" ? ([...block.children].slice(0, MAX_SLIDES) as HTMLElement[]) : [block];
      for (const el of targets) el.dataset.revealState = "waiting";
      waiting.set(block, targets);
      observer.observe(block);
    }

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      document.querySelectorAll<HTMLElement>("[data-reveal-state]").forEach(clear);
    };
  }, [pathname]);

  return null;
}

function clear(el: HTMLElement) {
  delete el.dataset.revealState;
  el.style.removeProperty("--reveal-delay");
}
