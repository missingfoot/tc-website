"use client";

import type { PressQuote } from "@/lib/types";
import Carousel from "@/components/ui/Carousel";
import Container from "@/components/ui/Container";
import Section, { type SectionTone } from "@/components/ui/Section";
import SectionIntro from "@/components/ui/SectionIntro";
import { QuoteMark } from "@/components/icons";

type PressQuotesProps = {
  /** Section background (default white). */
  tone?: SectionTone;
  heading: string;
  intro?: string;
  quotes: PressQuote[];
};

// How each card lies: a small turn and nudge, as if dropped on a table. Fixed, not random, so the
// server and browser agree and cards don't reshuffle; neighbours lean different ways.
const placements = ["-rotate-2 translate-y-1", "rotate-[1.5deg] -translate-y-1.5", "-rotate-1 translate-y-2", "rotate-2", "-rotate-[1.5deg] -translate-y-1", "rotate-1 translate-y-1.5", "-rotate-[2.5deg]"];

/** Carousel of cream quote cards laid down slightly askew (hovering one straightens and lifts it), each opening with a large quote mark and ending with the publication's logo. */
export default function PressQuotes({ heading, intro, quotes, tone = "white" }: PressQuotesProps) {
  return (
    <Section tone={tone} className="overflow-hidden">
      <Container>
        <SectionIntro heading={heading} intro={intro} />
        <Carousel
          items={quotes}
          getKey={(q, i) => q.publication + i}
          label="Press quotes"
          roomy
          // The slide stays still and takes the hover, so a card can't slip out from under the mouse
          slideClassName="group/card relative hover:z-10"
          dotLabel={(i, n) => `Show quote ${i} of ${n}`}
          renderItem={(q, i) => (
            <figure
              className={`flex h-full min-h-80 flex-col justify-between gap-8 rounded-2xl bg-cream p-8 text-ink shadow-sm transition-[rotate,translate,box-shadow] duration-500 ease-smooth group-hover/card:shadow-lifted motion-safe:group-hover/card:-translate-y-3 motion-safe:group-hover/card:rotate-0 ${placements[i % placements.length]}`}
            >
              <div>
                <QuoteMark className="h-8 w-11 text-ink/15" />
                <blockquote className="mt-6 text-lg leading-relaxed">{q.quote}</blockquote>
              </div>
              <figcaption className="flex justify-end">
                {q.logo ? (
                  // brightness-0 renders any logo solid black, toned down to sit with the text
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={q.logo} alt={q.publication} className="h-8 w-auto max-w-44 object-contain opacity-80 brightness-0" />
                ) : (
                  <span className="font-serif text-3xl font-bold tracking-tight">{q.publication}</span>
                )}
              </figcaption>
            </figure>
          )}
        />
      </Container>
    </Section>
  );
}
