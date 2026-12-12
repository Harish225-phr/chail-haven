import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/PageChrome";
import { Rooms, MountainExperience, Facilities } from "@/components/site/Sections";
import { Testimonials } from "@/components/site/Testimonials";
import { Testimonials as TestimonialsSection } from "@/components/site/Testimonials";
import { GoldButton, OutlineButton } from "@/components/site/primitives";
import roomDeluxe from "@/assets/room-deluxe.png";
import { HOTEL } from "@/lib/hotel";

export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      {
        title: "Rooms & Suites | Mountain View Rooms in Chail, Sharma Hotel",
      },
      {
        name: "description",
        content:
          "Compare rooms at Sharma Hotel Chail: Standard Cosy Double ₹1,800–₹2,500 and Deluxe Balcony Mountain-View ₹2,500–₹3,200 per room per night. Ask us for Family and Premium Valley-View rates.",
      },
      { property: "og:title", content: "Rooms & Suites | Sharma Hotel Chail" },
      {
        property: "og:description",
        content:
          "Balcony mountain-view rooms, family rooms and cosy doubles in Chail, Himachal Pradesh.",
      },
      { rel: "canonical", href: "https://sharmahotelchail.com/rooms" },
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Rooms & Suites"
        title="Rooms Made for Mountain Mornings."
        intro="Every room is kept spotless and simple, with private balconies, mountain views and the hills doing most of the decorating."
        image={roomDeluxe}
        imageAlt="Spacious mountain-view room with private balcony at Sharma Hotel Chail"
      >
        <GoldButton href="/contact#booking">Check Availability</GoldButton>
        <OutlineButton href={`https://wa.me/${HOTEL.whatsapp}`} target="_blank" tone="light">
          WhatsApp Us
        </OutlineButton>
      </PageHero>
      <Rooms />
      <MountainExperience />
      <Facilities />
      <TestimonialsSection />
    </SiteLayout>
  );
}
