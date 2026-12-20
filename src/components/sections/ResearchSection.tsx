import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Photo from "@/components/ui/Photo";
import Section, { type SectionTone } from "@/components/ui/Section";
import { sizes2x } from "@/lib/images";
import { hoverZoom, text } from "@/lib/styles";

/** A photo. Leave out `src` to show a placeholder box until the photo is ready. */
export type ResearchFigure = {
  src?: string;
  alt: string;
  /** Frame shape: 4:3 (default), or 16:9 for a wide image whose edges shouldn't be cropped (e.g. a credit). */
  shape?: "standard" | "wide";
};

type ResearchSectionProps = {
  heading: string;
  /** Headed text-and-photo pairs: on desktop the photo alternates sides (right, then left…); below the text on mobile. */
  rows: { heading: string; paragraphs: string[]; figure: ResearchFigure }[];
  cta?: { label: string; href: string };
  /** Section background (default white). */
  tone?: SectionTone;
};

function Figure({ figure }: { figure: ResearchFigure }) {
  return (
    <div className={`group/card relative overflow-hidden rounded-2xl bg-cream ${figure.shape === "wide" ? "aspect-video" : "aspect-4/3"}`}>
      {figure.src ? (
        <div className={hoverZoom}>
          <Photo src={figure.src} alt={figure.alt} sizes={sizes2x(["(min-width: 1024px)", "600px"], [null, "100vw"])} quality={90} className="object-cover" />
        </div>
      ) : (
        <div role="img" aria-label={figure.alt} className={`absolute inset-0 grid place-items-center ${text.label}`}>
          Photo coming soon
        </div>
      )}
    </div>
  );
}

/**
 * Research write-up: a heading, then headed paragraphs each paired with a photo (e.g. Labs' people
 * mapping and room activity metrics), then a link.
 */
export default function ResearchSection({ heading, rows, cta, tone = "white" }: ResearchSectionProps) {
  return (
    <Section tone={tone}>
      <Container>
        <h2 data-reveal className={text.sectionHeading}>{heading}</h2>
        <div className="mt-6 flex flex-col gap-10 lg:mt-10 lg:gap-16">
          {rows.map((row, i) => (
            <div key={row.heading} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div data-reveal className="max-w-lg">
                <h3 className={text.subheading}>{row.heading}</h3>
                <div className={`mt-4 flex flex-col gap-6 ${text.body}`}>
                  {row.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
              {/* Every second row puts its photo on the left on desktop, so the rows zigzag */}
              <div data-reveal="image" className={i % 2 ? "lg:order-first" : ""}>
                <Figure figure={row.figure} />
              </div>
            </div>
          ))}
        </div>
        {cta && (
          <div data-reveal className="mt-10 lg:mt-16">
            <Button href={cta.href} variant="dark" arrow className="w-full justify-center lg:w-auto">
              {cta.label}
            </Button>
          </div>
        )}
      </Container>
    </Section>
  );
}
