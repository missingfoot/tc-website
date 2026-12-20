import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Gallery from "@/components/sections/Gallery";
import CollageSplit from "@/components/sections/CollageSplit";
import RoomCards from "@/components/sections/RoomCards";
import FeatureGroups from "@/components/sections/FeatureGroups";
import Testimonials from "@/components/sections/Testimonials";
import Reviews from "@/components/sections/Reviews";
import Directions from "@/components/sections/Directions";
import SocialLinks from "@/components/sections/SocialLinks";
import PromoCards from "@/components/sections/PromoCards";
import { oldOakMapEmbed, oldOakTravelModes } from "@/content/directions";
import { oldOakIncluded } from "@/content/included";
import Button from "@/components/ui/Button";
import FloatingButton from "@/components/ui/FloatingButton";
import EnquiryButton from "@/components/enquiry/EnquiryButton";
import { Icon360 } from "@/components/icons";
import { oldOakBenefitsImages, oldOakCommunityCards, oldOakGallery, oldOakRooms, oldOakPromos, oldOakReviews, oldOakTestimonials, socialLinks } from "@/content/old-oak";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Old Oak co-living, North London",
  description: "Home to over 500 people, The Collective Old Oak pairs private rooms from £245 a week with shared spaces, events and all-inclusive bills.",
  image: "/images/old-oak/hero.jpg",
});

export default function OldOak() {
  return (
    <>
      <Hero
        image="/images/old-oak/hero.jpg"
        imageAlt="The Collective Old Oak lounge"
        eyebrow="North London"
        title="Old Oak"
        subtitle="Live somewhere that's home, and so much more."
        action={<EnquiryButton kind="living" variant="light" />}
      />

      <Intro raised heading="Co-living at Old Oak" action={<EnquiryButton kind="living" variant="light" />}>
        More than just bricks and mortar, The Collective Old Oak is a vibrant community that uses
        shared spaces and facilities to create a more fulfilling lifestyle. Home to over 500 people
        from all walks of life, all our members share a curious mind and a desire to live their life
        in a more connected way with the people around them.
      </Intro>

      <Gallery
        heading="Explore the spaces"
        intro="Co-living is a living experience that's bold, exciting and unique. By combining shared spaces with events and opportunities to connect, collective living provides a platform for you to maximise your potential."
        images={oldOakGallery}
        footer={
          // TODO: the real 3D tour. Until there is one, this address doesn't exist, so it shows the 404 page
          <Button href="/locations/old-oak/3d-tour" variant="dark">
            <Icon360 />
            View 3D Tour
          </Button>
        }
      />

      <CollageSplit
        heading={
          <>
            The benefits of <span className="whitespace-nowrap">co-living</span>
          </>
        }
        images={oldOakBenefitsImages}
      >
        <p>
          We know that one of the most daunting things about moving is feeling isolated or alone.
          Whether you&apos;re new to the city, trying to meet new people, starting a business or
          building your career, co-living at Old Oak helps you to feel part of something bigger. Old
          Oak is a place fuelled by experiences. Our diverse group of members creates the perfect
          environment for you to immerse yourself and discover something new every single day.
        </p>
        <p>
          Whether it&apos;s in your private apartment, or in one of our more quiet shared spaces like
          the library or spa, Old Oak provides ample space for you to take a bit of much needed time
          out. The age-old &apos;work hard, play harder&apos; is realized at Old Oak. With a games room,
          cinema room, multiple restaurants and bars, and a roof garden, there&apos;s more than enough
          to keep even the most active busy.
        </p>
      </CollageSplit>

      <PromoCards cards={oldOakCommunityCards} />

      <RoomCards
        heading="Explore the rooms"
        intro="Each room in Old Oak has unique co-living feel that is designed to make you feel at home but not keep you in your room where you are encouraged to explore and make connections with other members."
        rooms={oldOakRooms}
      />

      <FeatureGroups
        heading="What’s included"
        intro="More than just bricks and mortar, The Collective Old Oak is a vibrant community that uses shared spaces and facilities to create a more fulfilling lifestyle."
        groups={oldOakIncluded}
      />

      <Testimonials
        heading="Residents love our spaces"
        intro="More than just bricks and mortar, The Collective Old Oak is a vibrant community that uses shared spaces and facilities to create a more fulfilling lifestyle."
        testimonials={oldOakTestimonials}
      />

      <Reviews heading="Rated 5 stars" intro="What residents and guests say about staying with us." reviews={oldOakReviews} />

      <Directions
        heading="Well connected"
        intro="Situated on the banks of the canal in Willesden Junction, Old Oak is perfectly positioned to access London, with both tube and rail connections close by."
        modes={oldOakTravelModes}
        mapEmbedUrl={oldOakMapEmbed}
        place="Old Oak"
      />

      <SocialLinks
        heading="Connect with us"
        intro="Keep up with what we are up to on social media, and get the chance to get promotions!"
        links={socialLinks}
        cta={{ label: "Sign up for a newsletter", href: "#" }}
      />

      <PromoCards cards={oldOakPromos} />

      <FloatingButton>
        <EnquiryButton kind="living" />
      </FloatingButton>
    </>
  );
}
