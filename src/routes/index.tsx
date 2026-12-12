import { createFileRoute } from "@tanstack/react-router";
import { Coffee, MapPin, Mountain, Users } from "lucide-react";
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
  head: () => ({
    meta: [
      {
        title: "Sharma Hotel Chail | Mountain View Stay in Chail, Himachal Pradesh",
      },
      {
        name: "description",
        content:
          "Find a peaceful hotel in Chail, Himachal Pradesh. Sharma Hotel Chail offers comfortable rooms, balcony and mountain views, family-friendly stays, dining and easy booking by phone or WhatsApp.",
      },
      { property: "og:title", content: "Sharma Hotel Chail | A Peaceful Stay in the Hills" },
      {
        property: "og:description",
        content:
          "Comfortable rooms, mountain-view balconies and warm hospitality in Chail, Himachal Pradesh.",
      },
    ],
    links: [{ rel: "canonical", href: "https://sharmahotelchail.com/" }],
  }),
  component: Index,
});

const stayHighlights = [
  { icon: Mountain, title: "Himalayan views", detail: "A slower pace in the hills" },
  { icon: Users, title: "Family friendly", detail: "Comfortable stays for all" },
  { icon: Coffee, title: "On-site dining", detail: "Home-style meals" },
  { icon: MapPin, title: "Chail, Himachal", detail: "Close to local highlights" },
];

function StayHighlights() {
  return (
    <section aria-label="Sharma Hotel Chail highlights" className="relative z-10 -mt-8 px-5">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-border bg-card shadow-[0_20px_60px_-38px_rgba(20,45,35,.55)] sm:grid-cols-2 lg:grid-cols-4">
        {stayHighlights.map((item, index) => (
          <div
            key={item.title}
            className={`flex items-center gap-4 px-6 py-5 ${index < stayHighlights.length - 1 ? "border-b border-border sm:border-b-0 lg:border-r" : ""} ${index === 0 || index === 2 ? "sm:border-r lg:border-r" : ""}`}
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <item.icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span>
              <span className="block font-medium text-primary">{item.title}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">{item.detail}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <StayHighlights />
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
