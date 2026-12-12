import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/PageChrome";
import { Facilities, Highlights, WhyStay } from "@/components/site/Sections";
import { GoldButton, OutlineButton } from "@/components/site/primitives";
import terraceView from "@/assets/terrace-view.png";
import { HOTEL } from "@/lib/hotel";

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      {
        title: "Facilities & Amenities | Sharma Hotel Chail",
      },
      {
        name: "description",
        content:
          "Hotel facilities in Chail — free Wi-Fi, free private parking, 24-hour front desk, room service, private bathrooms, flat-screen TVs, balconies and family rooms at Sharma Hotel Chail.",
      },
      { property: "og:title", content: "Facilities & Amenities | Sharma Hotel Chail" },
      {
        property: "og:description",
        content:
          "Free Wi-Fi, parking, 24-hour front desk, room service, balconies and family rooms in Chail.",
      },
      { rel: "canonical", href: "https://sharmahotelchail.com/facilities" },
    ],
  }),
  component: FacilitiesPage,
});

function FacilitiesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Facilities"
        title="Everything Taken Care Of."
        intro="From free Wi-Fi and parking to room service and 24-hour front desk — the small things that make a mountain stay easy."
        image={terraceView}
        imageAlt="Open-air terrace with panoramic Himalayan valley views at Sharma Hotel Chail"
      >
        <GoldButton href="/contact#booking">Book Your Stay</GoldButton>
        <OutlineButton href={`https://wa.me/${HOTEL.whatsapp}`} target="_blank" tone="light">
          Ask a Question
        </OutlineButton>
      </PageHero>
      <Facilities />
      <Highlights />
      <WhyStay />
    </SiteLayout>
  );
}
