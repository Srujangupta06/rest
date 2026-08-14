import type { Metadata } from "next";
import { Chef } from "@/components/sections/Chef";
import { EventsTeaser } from "@/components/sections/EventsTeaser";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Instagram } from "@/components/sections/Instagram";
import { MenuPreview } from "@/components/sections/MenuPreview";
import { Metrics } from "@/components/sections/Metrics";
import { Newsletter } from "@/components/sections/Newsletter";
import { Proof } from "@/components/sections/Proof";
import { ReservationCta } from "@/components/sections/ReservationCta";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { StoryTeaser } from "@/components/sections/StoryTeaser";
import { Visit } from "@/components/sections/Visit";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home",
  description: site.description,
};

export default function HomePage() {
  return (
    <>
      <div className="flex 2xl:h-[calc(100svh-4.75rem)] flex-col overflow-hidden">
        <Hero />
        <Metrics />
      </div>
      {/*<StoryTeaser />*/}
      <SignatureDishes />
      {/*<MenuPreview />*/}
      <Chef />
      <Proof />
      <ReservationCta />
      <Gallery />
      <EventsTeaser />
      <Visit />
      <Instagram />
      <Newsletter />
    </>
  );
}
