import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/icons";
import AnchorLink from "@/components/ui/AnchorLink";

type ButtonProps = {
  children: ReactNode;
  /**
   * "light" cream, "dark" ink, "white" plain white, "glass" translucent white for dark backgrounds,
   * "outline" white with a thin border (secondary actions on white, e.g. "Edit").
   */
  variant?: "light" | "dark" | "white" | "glass" | "outline";
  /** Appends an arrow icon after the label. */
  arrow?: boolean;
  /** 40px instead of 48px: only for the header bar, where a full-size button crowds the pill. */
  compact?: boolean;
  /** Makes the whole card it sits in clickable. The card needs `relative`, and nothing positioned between the two. */
  stretched?: boolean;
  className?: string;
} & (
  /** `newTab` opens the link in a new tab (e.g. a public page from the account area). */
  | { href: string; newTab?: boolean; onClick?: never; type?: never; download?: never }
  /** A file to download (a plain <a download>, so it isn't routed or prefetched). */
  | { href: string; download: true; newTab?: never; onClick?: never; type?: never }
  | { href?: never; onClick: () => void; type?: never; download?: never; newTab?: never }
  /** A form's submit button. */
  | { href?: never; onClick?: never; type: "submit"; download?: never; newTab?: never }
);

const variants = {
  light: "bg-cream text-ink from-cream-deep",
  dark: "bg-ink text-white from-ink-soft",
  white: "bg-white text-ink from-cream-dark",
  glass: "bg-white/10 text-white from-white/15",
  outline: "border border-ink/15 bg-white text-ink from-cream",
};

/**
 * On hover the variant's deeper tone (its from- colour) washes in from the left behind a soft,
 * feathered edge, and melts back out on leaving. It's a background three times the button's width
 * (solid, then a button-wide fade, then clear) that slides across. With reduced motion the colour
 * just changes. Pressing shrinks the button slightly.
 */
const wash =
  "bg-linear-to-r from-34% to-transparent to-66% bg-[length:300%_100%] bg-right bg-no-repeat hover:bg-left [transition:scale_150ms,background-position_600ms_var(--ease-smooth)] motion-reduce:[transition:none]";

// Not on a stretched button: scaling it would pull its clickable area back in mid-click
const press = "active:scale-97 motion-reduce:active:scale-100";
const stretch = "after:absolute after:inset-0";

/**
 * Pill button from the Figma. Always 48px tall. A link with `href` (add `download` for a file), a
 * button with `onClick`, or a form's submit button with `type="submit"`.
 */
export default function Button({ children, variant = "light", arrow = false, compact = false, stretched = false, className = "", ...action }: ButtonProps) {
  const classes = `group/button inline-flex ${compact ? "h-10 px-5" : "h-12 px-6"} items-center gap-2.5 rounded-full text-base font-bold leading-6 ${wash} ${stretched ? stretch : press} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="transition-transform duration-300 ease-smooth motion-safe:group-hover/button:translate-x-1" />}
    </>
  );
  // In-page anchors aren't <Link>s: it ignores a second click on the hash the URL already has, so
  // "See our open positions" would only scroll once
  if (action.href?.startsWith("#")) {
    return (
      <AnchorLink href={action.href as `#${string}`} className={classes}>
        {content}
      </AnchorLink>
    );
  }
  // Files are plain links
  if (action.download) {
    return (
      <a href={action.href} download={action.download || undefined} className={classes}>
        {content}
      </a>
    );
  }
  if (action.href !== undefined) {
    return (
      <Link href={action.href} className={classes} {...(action.newTab && { target: "_blank", rel: "noopener" })}>
        {content}
        {action.newTab && <span className="sr-only"> (opens in a new tab)</span>}
      </Link>
    );
  }
  return (
    <button type={action.type ?? "button"} onClick={action.onClick} className={classes}>
      {content}
    </button>
  );
}
