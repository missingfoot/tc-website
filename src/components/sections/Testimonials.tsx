"use client";

import Photo from "@/components/ui/Photo";
import { useState } from "react";
import type { Testimonial } from "@/lib/types";
import Button from "@/components/ui/Button";
import Carousel from "@/components/ui/Carousel";
import Container from "@/components/ui/Container";
import Section, { type SectionTone } from "@/components/ui/Section";
import SectionIntro from "@/components/ui/SectionIntro";
import VideoModal from "@/components/ui/VideoModal";
import { Play } from "@/components/icons";
import { sizes2x } from "@/lib/images";
import { hoverZoom } from "@/lib/styles";

type TestimonialsProps = {
  /** Section background (default cream). */
  tone?: SectionTone;
  heading: string;
  intro?: string;
  testimonials: Testimonial[];
};

/** Carousel of resident portraits, each with a "Meet <name>" button that plays their video. */
export default function Testimonials({ heading, intro, testimonials, tone = "cream" }: TestimonialsProps) {
  const [playing, setPlaying] = useState<Testimonial | null>(null);

  return (
    <Section tone={tone} className="overflow-hidden">
      <Container>
        <SectionIntro heading={heading} intro={intro} />
        <Carousel
          items={testimonials}
          getKey={(t, i) => t.name + i}
          label="Resident videos"
          dotLabel={(i, n) => `Show resident ${i} of ${n}`}
          slideClassName="group/card relative isolate aspect-square overflow-hidden rounded-2xl bg-ink/10"
          renderItem={(t) => (
            <>
              <div className={`-z-10 ${hoverZoom}`}>
                <Photo
                  src={t.image.src}
                  alt={t.image.alt}
                  draggable={false}
                  sizes={sizes2x([null, "300px"])}
                  quality={90}
                  className="object-cover"
                  style={{ objectPosition: t.image.position ?? "center" }}
                />
              </div>
              <div className="flex size-full items-end justify-center pb-8">
                <Button variant="white" stretched onClick={() => setPlaying(t)} className="whitespace-nowrap">
                  <Play className="shrink-0 transition-transform duration-300 ease-smooth motion-safe:group-hover/button:scale-115" />
                  Meet {t.name}
                </Button>
              </div>
            </>
          )}
        />
      </Container>

      <VideoModal video={playing ? (playing.video ?? "") : null} title={playing ? `Meet ${playing.name}` : ""} onClose={() => setPlaying(null)} />
    </Section>
  );
}
