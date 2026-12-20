import type { Cta } from "@/lib/types";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section, { type SectionTone } from "@/components/ui/Section";
import SectionIntro from "@/components/ui/SectionIntro";
import { Facebook, Instagram, Mail, Twitter, YouTube } from "@/components/icons";
import { pressable } from "@/lib/styles";

const PLATFORM_ICONS = { youtube: YouTube, twitter: Twitter, facebook: Facebook, instagram: Instagram, email: Mail };

export type SocialLink = { platform: keyof typeof PLATFORM_ICONS; label: string; href: string };

type SocialLinksProps = {
  /** Section background (default cream). */
  tone?: SectionTone;
  heading: string;
  intro?: string;
  links: SocialLink[];
  cta?: Cta;
};

/**
 * Heading and intro, a row of square social icon links and a call-to-action button.
 * Centred on desktop; on mobile the icons spread across the width and the button is full width.
 */
export default function SocialLinks({ heading, intro, links, cta, tone = "cream" }: SocialLinksProps) {
  return (
    <Section tone={tone}>
      <Container className="flex flex-col items-start lg:items-center">
        <SectionIntro heading={heading} intro={intro} />

        <ul data-reveal className="mt-10 flex w-full justify-between gap-2 lg:w-auto lg:gap-4 lg:justify-center">
          {links.map(({ platform, label, href }) => {
            const PlatformIcon = PLATFORM_ICONS[platform];
            const external = !href.startsWith("mailto:");
            return (
              <li key={platform}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  // Same hover as the white Button variant
                  className={`group/button flex size-12 items-center min-[360px]:size-14 justify-center rounded-xl bg-white text-ink hover:bg-cream-dark ${pressable}`}
                >
                  <PlatformIcon className="transition-transform duration-300 ease-smooth motion-safe:group-hover/button:scale-115" />
                </a>
              </li>
            );
          })}
        </ul>

        {cta && (
          <div data-reveal className="mt-10 w-full lg:w-auto">
            <Button href={cta.href} variant="dark" arrow className="w-full justify-center lg:w-auto">
              {cta.label}
            </Button>
          </div>
        )}
      </Container>
    </Section>
  );
}
