import Photo from "@/components/ui/Photo";
import CompactGallery from "@/components/ui/CompactGallery";
import CardRow from "@/components/ui/CardRow";
import { RoomPriceLabel, RoomPricingControl, RoomPricingProvider } from "@/components/ui/RoomPricing";
import type { Room } from "@/lib/types";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Pill from "@/components/ui/Pill";
import Section, { type SectionTone } from "@/components/ui/Section";
import SectionIntro from "@/components/ui/SectionIntro";
import { sizes2x } from "@/lib/images";
import { hoverZoom } from "@/lib/styles";

type RoomCardsProps = {
  /** Section background (default cream). */
  tone?: SectionTone;
  heading: string;
  intro?: string;
  rooms: Room[];
  /** Button label on each card (default "View Room"). */
  ctaLabel?: string;
};

/**
 * Section heading and intro, then a card per room type or location: photo, name, price, features
 * and a link. Three to a row on desktop; more than three scroll sideways on one line.
 */
export default function RoomCards({ heading, intro, rooms, ctaLabel = "View Room", tone = "cream" }: RoomCardsProps) {
  // Membership lengths with prices, longest first: when there are some, a control above the cards picks one
  const lengths = [...new Set(rooms.flatMap((room) => room.prices?.map((p) => p.months) ?? []))].sort((a, b) => b - a);

  const grid = "mt-6 gap-6 md:mt-12 md:gap-8 lg:gap-10";
  const cards = rooms.map((room) => (
    <li key={room.name} data-reveal className="group/card">
      <RoomCard room={room} ctaLabel={ctaLabel} />
    </li>
  ));

  const content = (
    <>
      <SectionIntro heading={heading} intro={intro} />
      {lengths.length > 0 && (
        // As wide as the cards below, so it lines up with their edges. Mobile: a little wider (as wide as
        // the site header) and stuck to the top of the screen through the section, moving down to make room
        // whenever the header is showing
        <div
          data-reveal
          className={`relative z-20 mt-10 max-md:sticky max-md:top-3 max-md:-mx-3 max-md:transition-[top] max-md:duration-300 max-md:ease-smooth max-md:motion-reduce:transition-none max-md:[body:has(header[data-hidden=false])_&]:top-22 ${rooms.length >= 3 ? "" : "mx-auto max-w-4xl"}`}
        >
          <RoomPricingControl lengths={lengths} />
        </div>
      )}
      {rooms.length > 3 ? (
        <CardRow count={rooms.length} label={heading} className={grid}>
          {cards}
        </CardRow>
      ) : (
        <ul className={`grid md:grid-cols-2 ${grid} ${rooms.length === 3 ? "lg:grid-cols-3" : "mx-auto max-w-4xl"}`}>{cards}</ul>
      )}
    </>
  );

  return (
    // Clipped, not hidden: overflow-hidden would stop the bar sticking
    <Section tone={tone} className="overflow-x-clip">
      <Container>{lengths.length > 0 ? <RoomPricingProvider lengths={lengths}>{content}</RoomPricingProvider> : content}</Container>
    </Section>
  );
}

const cardSizes = sizes2x(["(min-width: 1024px)", "354px"], ["(min-width: 768px)", "50vw"], [null, "100vw"]);

/** Kept short: the name and price share a row, and the features are plain icon rows. Slightly roomier from md. */
function RoomCard({ room, ctaLabel }: { room: Room; ctaLabel: string }) {
  return (
    <article className="relative isolate flex h-full flex-col overflow-hidden rounded-2xl bg-white">
      {room.photos && room.photos.length > 1 ? (
        // Flush with the card's top edge: the card's own rounding clips it
        <CompactGallery images={room.photos} floorPlan={room.floorPlan} sizes={cardSizes} aspect="aspect-[7/5]" className="z-10" href={room.href} />
      ) : (
        <div className="relative aspect-[7/5] overflow-hidden">
          <div className={hoverZoom}>
            <Photo
              src={room.image.src}
              alt={room.image.alt}
              sizes={cardSizes}
              quality={90}
              className="object-cover"
              style={{ objectPosition: room.image.position ?? "center" }}
            />
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 md:py-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xl font-medium text-ink">{room.name}</h3>
            {room.subtitle && <p className="mt-1 text-sm text-stone">{room.subtitle}</p>}
          </div>
          <Pill className="px-3 text-sm">{room.prices ? <RoomPriceLabel prices={room.prices} fallback={room.price} /> : room.price}</Pill>
        </div>

        <ul className="mt-4 grid w-full grid-cols-2 gap-x-3 gap-y-3 border-t border-ink/10 pt-4 md:mt-6 md:gap-y-5 md:pt-6">
          {room.features.map(({ icon, label }) => {
            const FeatureIcon = icon;
            return (
              <li key={label} className="flex items-center gap-2">
                <FeatureIcon className="text-ink" />
                <span className="text-sm leading-tight text-stone">{label}</span>
              </li>
            );
          })}
        </ul>

        {/* At the bottom, so the buttons line up across a row */}
        <div className="mt-auto pt-5 md:pt-8">
          <Button href={room.href} variant="dark" arrow stretched className="w-full justify-center">
            {ctaLabel}
          </Button>
        </div>
      </div>
    </article>
  );
}
