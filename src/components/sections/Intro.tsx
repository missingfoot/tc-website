import type { ReactNode } from "react";
import type { Cta } from "@/lib/types";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section, { type SectionTone } from "@/components/ui/Section";
import { text } from "@/lib/styles";

type IntroProps = {
  /** Section background (default white). */
  tone?: SectionTone;
  heading: string;
  /** Body copy. Pass a string, or JSX for several paragraphs. */
  children: ReactNode;
  cta?: Cta;
  /** A button of your own in place of `cta`, e.g. one that opens a form. */
  action?: ReactNode;
  /** Overlap the block above with rounded corners on mobile (use directly under the Hero). */
  raised?: boolean;
};

/** Headings longer than this (characters) are set a size smaller on desktop, so they don't tower over the text beside them. */
const LONG_HEADING = 40;

/** Introductory heading beside body text and an optional button: right-aligned towards the text on desktop, stacked on mobile. */
export default function Intro({ heading, children, cta, action, raised = false, tone = "white" }: IntroProps) {
  const body = (
    <div data-reveal className={`flex flex-col gap-5 ${text.body}`}>{typeof children === "string" ? <p>{children}</p> : children}</div>
  );
  const button = (action || cta) && (
    // Full width below lg, so a group of buttons can fill it; a single button keeps its own width
    <div data-reveal className="max-lg:w-full">
      {action ??
        (cta && (
          <Button href={cta.href} arrow>
            {cta.label}
          </Button>
        ))}
    </div>
  );

  return (
    <Section tone={tone} raised={raised}>
      <Container className="grid gap-10 lg:grid-cols-[1fr_509px] lg:gap-28">
        <h2
          data-reveal
          className={`text-3xl font-bold leading-heading text-ink lg:text-right lg:text-balance ${heading.length > LONG_HEADING ? "lg:text-4xl xl:text-5xl" : "lg:text-5xl xl:text-6xl"}`}
        >
          {heading}
        </h2>
        <div className="flex max-w-lg flex-col items-start gap-8 lg:pt-4">
          {body}
          {button}
        </div>
      </Container>
    </Section>
  );
}
