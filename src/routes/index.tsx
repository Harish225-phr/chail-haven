import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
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
import { Footer } from "@/components/site/Footer";
import { FloatingButtons } from "@/components/site/FloatingButtons";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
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
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
