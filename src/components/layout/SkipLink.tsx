/** The first thing the Tab key reaches: jumps past the menu to the page's <main id="main">. Hidden until then. */
export default function SkipLink() {
  return (
    <a
      href="#main"
      className="fixed top-4 left-4 z-60 flex h-12 -translate-y-24 items-center rounded-full bg-white px-6 text-base font-bold text-ink shadow-lg shadow-black/20 focus:translate-y-0"
    >
      Skip to main content
    </a>
  );
}
