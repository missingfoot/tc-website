"use client";

import type { ReactNode } from "react";
import CarouselDots from "@/components/ui/CarouselDots";
import { useSnapCarousel } from "@/hooks/useSnapCarousel";

/** Cards across the content's width on desktop: the rest are reached by scrolling. */
const VISIBLE = 3;

type CardRowProps = {
  /** One <li> per card. */
  children: ReactNode;
  /** How many cards there are (more than three). */
  count: number;
  /** Accessible name for the list, e.g. "Explore the rooms". */
  label: string;
  className?: string;
};

/**
 * More than three cards on one line from lg, the width they'd be in a row of three: swipe, drag or
 * use the dots for the rest. Below lg they're a plain grid (one column, two from md). Like `Carousel`,
 * the scroller spans the window, so put it in a Container, in a Section with `overflow-x-clip`.
 */
export default function CardRow({ children, count, label, className = "" }: CardRowProps) {
  // Stops once the last card is in view, so there are fewer positions than cards
  const positions = count - VISIBLE + 1;
  const { ref, index, goTo } = useSnapCarousel(positions);

  return (
    <>
      <ul
        ref={ref}
        aria-label={label}
        // Dragging from a card's button moves the row rather than picking up the link
        onDragStart={(e) => e.preventDefault()}
        className={`grid md:grid-cols-2 lg:-mx-12 lg:flex lg:cursor-grab lg:snap-x lg:snap-mandatory lg:scroll-px-12 lg:overflow-x-auto lg:overflow-y-hidden lg:overscroll-x-contain lg:px-12 lg:select-none lg:[scrollbar-width:none] lg:*:w-[calc((100%-5rem)/3)] lg:*:shrink-0 lg:*:snap-start lg:active:cursor-grabbing xl:[--g:max(12rem,calc((100vw-90rem)/2+12rem))] xl:-mx-(--g) xl:scroll-px-(--g) xl:px-(--g) lg:[&::-webkit-scrollbar]:hidden ${className}`}
      >
        {children}
      </ul>
      <CarouselDots count={positions} index={index} goTo={goTo} label={(i, n) => `Show cards from ${i} of ${n}`} className="max-lg:hidden" />
    </>
  );
}
