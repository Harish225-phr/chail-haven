import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/PageChrome";
import { Hero } from "@/components/site/Hero";
import {
  Welcome,
  Highlights,
  Rooms,
  MountainExperience,
  ChailStory,
  Attractions,
  Dining,
  Facilities,
  WhyStay,
} from "@/components/site/Sections";
import { Gallery } from "@/components/site/Gallery";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { Booking } from "@/components/site/Booking";
import { MapSection } from "@/components/site/MapSection";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <SiteLayout splash>
      <Hero />
      <Welcome />
      <Highlights />
      <Rooms />
      <MountainExperience />
      <ChailStory />
      <Attractions />
      <Dining />
      <Facilities />
      <Gallery />
      <WhyStay />
      <Testimonials />
      <FAQ />
      <Booking />
      <MapSection />
    </SiteLayout>
  );
}
