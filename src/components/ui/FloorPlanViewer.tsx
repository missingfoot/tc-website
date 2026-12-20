"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Close, Search } from "@/components/icons";
import { useModalDialog } from "@/hooks/useModalDialog";
import type { FloorPlan } from "@/lib/types";

/**
 * A floor plan in a bordered box that opens to fill the screen (the cross or Escape closes it). On an
 * upright phone, where a wide drawing is still small, a tap there zooms in on that spot and dragging
 * moves around; another tap zooms back out.
 */
export default function FloorPlanViewer({ plan }: { plan: FloorPlan }) {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useModalDialog(open);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    setZoomed(false);
  };

  const toggleZoom = (e: MouseEvent<HTMLDivElement>) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const x = e.clientX / scroller.clientWidth;
    flushSync(() => setZoomed(!zoomed));
    // Keeps the tapped spot in the middle
    scroller.scrollLeft = x * scroller.scrollWidth - scroller.clientWidth / 2;
  };

  return (
    <>
      {/* Wide drawings fill the box, trimming their blank space; squarer ones are shown whole */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="View the floor plan full screen"
        className={`group/button relative block w-full overflow-hidden rounded-2xl bg-white ring-1 ring-ink/10 ring-inset ${plan.wide ? "aspect-[3/2]" : "aspect-square md:aspect-[7/5]"}`}
      >
        {/* Line drawing: served as the original file (small, lossless), since re-encoding blurs thin lines */}
        <Image src={plan.src} alt={plan.alt} fill unoptimized className={`mix-blend-multiply ${plan.wide ? "object-cover" : "object-contain p-2 md:p-4"}`} />
        {/* Bottom left is the one corner every drawing leaves clear */}
        <span className="absolute bottom-2 left-2 flex size-10 items-center justify-center rounded-full bg-cream text-ink transition-colors group-hover/button:bg-cream-dark md:bottom-4 md:left-4">
          <Search className="size-5 transition-transform duration-300 ease-smooth motion-safe:group-hover/button:scale-115" />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Floor plan"
        onClose={close}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-white opacity-0 transition-[opacity,display,overlay] transition-discrete duration-300 ease-smooth open:opacity-100 starting:open:opacity-0 motion-reduce:transition-none"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 z-10 flex size-12 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-ink-soft lg:top-6 lg:right-6"
        >
          <Close />
        </button>
        <div ref={scrollerRef} className="size-full overflow-x-auto overflow-y-hidden overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {/* Zooming is a visual aid only, so it isn't a button: the description is the same either way */}
          <div onClick={toggleZoom} className={`relative h-full ${zoomed ? "max-lg:portrait:w-[250%]" : ""}`}>
            <Image src={plan.src} alt={plan.alt} fill unoptimized className="object-contain p-2 lg:p-12" />
          </div>
        </div>
      </dialog>
    </>
  );
}
