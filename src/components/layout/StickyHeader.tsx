"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/** Distance scrolled (px) before the header docks into its floating pill. */
const SCROLL_THRESHOLD = 20;
/** Scroll movement (px) that counts as changing direction, so small jitters don't flicker it. */
const DIRECTION_THRESHOLD = 8;

const HeaderContext = createContext<{ open: boolean; setOpen: (open: boolean) => void; docked: boolean } | null>(null);

function useHeader() {
  const context = useContext(HeaderContext);
  if (!context) throw new Error("Header components must be used inside StickyHeader");
  return context;
}

/** Open/close state of the mobile menu, shared by the header and the menu. */
export function useMobileMenu() {
  const { open, setOpen } = useHeader();
  return { open, setOpen };
}

/**
 * Fixed site header with white text. Over the top of the page it's transparent; once
 * scrolled (or while the mobile menu is open) a dark rounded pill fades in behind the logo
 * and links — see HeaderDock. The content never moves sideways, so the change is smooth.
 * One height (h-24) in every state, so nothing shifts when it docks. On mobile, once docked it
 * slides away while scrolling down (so it's out of the way when reading) and comes back on
 * scrolling up; desktop has the room to keep it in view.
 */
export default function StickyHeader({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);
  const [open, setOpen] = useState(false);
  const docked = scrolled || open;
  const hidden = scrolled && scrollingDown && !open;

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > SCROLL_THRESHOLD);
      if (Math.abs(y - last) < DIRECTION_THRESHOLD) return;
      setScrollingDown(y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <HeaderContext.Provider value={{ open, setOpen, docked }}>
      <header
        data-docked={docked}
        data-hidden={hidden}
        // Tabbing into the header brings it back
        onFocus={() => setScrollingDown(false)}
        // Only translated while hidden: a transform makes the header the containing block for the
        // mobile menu's fixed panels, which would squash them into the header bar
        className={`fixed inset-x-0 top-0 z-50 h-24 text-white transition-[translate] duration-300 ease-smooth ${hidden ? "max-lg:-translate-y-full" : ""}`}
      >
        {children}
      </header>
    </HeaderContext.Provider>
  );
}

/**
 * The floating dark pill behind the header content. Place it inside the header's
 * (relative, isolated) Container. Insets are the Container's gutter minus a little, so the
 * pill extends 12px (mobile) / 24px (md+) past the content on each side.
 */
export function HeaderDock() {
  const { docked } = useHeader();
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-x-3 top-1/2 -z-10 h-16 -translate-y-1/2 rounded-full bg-ink/90 shadow-lg shadow-black/20 backdrop-blur-md transition-opacity duration-300 ease-smooth md:inset-x-6 xl:inset-x-42 ${
        docked ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}

/**
 * Mobile only: the page title, centred in the top bar between the logo and the menu button. Tapping
 * it scrolls back to the top, as tapping the top of the screen does on iPhone (smoothly, unless
 * reduced motion is on: see `scroll-behavior` in globals.css).
 */
export function HeaderTitle({ title }: { title?: string }) {
  if (!title) return null;
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      className="absolute left-1/2 max-w-1/2 -translate-x-1/2 truncate text-base font-bold lg:hidden"
    >
      {title}
      <span className="sr-only">, back to top</span>
    </button>
  );
}
