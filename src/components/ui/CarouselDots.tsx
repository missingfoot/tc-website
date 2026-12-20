type CarouselDotsProps = {
  count: number;
  index: number;
  goTo: (index: number) => void;
  /** Each dot's accessible name, e.g. (i, n) => `Show resident ${i} of ${n}`. */
  label?: (position: number, total: number) => string;
  className?: string;
};

/** A carousel's dots: one per position, the current one dark. Hidden when there's nowhere to go. */
export default function CarouselDots({ count, index, goTo, label = (i, n) => `Show slide ${i} of ${n}`, className = "" }: CarouselDotsProps) {
  if (count < 2) return null;
  return (
    <div data-reveal className={`mt-6 flex justify-center lg:mt-12 ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" onClick={() => goTo(i)} aria-label={label(i + 1, count)} aria-current={i === index} className="px-1 py-2">
          <span className={`block size-2 rounded-full transition-colors ${i === index ? "bg-ink" : "bg-ink/15 hover:bg-ink/40"}`} />
        </button>
      ))}
    </div>
  );
}
