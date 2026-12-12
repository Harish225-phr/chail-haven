import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/PageChrome";
import { Dining } from "@/components/site/Sections";
import { Testimonials } from "@/components/site/Testimonials";
import { GoldButton, OutlineButton } from "@/components/site/primitives";
import restaurantHall from "@/assets/restaurant-hall.png";
import { HOTEL } from "@/lib/hotel";

export const Route = createFileRoute("/dining")({
  head: () => ({
    meta: [
      {
        title: "Dining & Restaurant | Sharma Hotel Chail",
      },
      {
        name: "description",
        content:
          "On-site restaurant at Sharma Hotel Chail serving home-style meals, continental breakfast and vegetarian options, with room service available throughout your stay.",
      },
      { property: "og:title", content: "Dining & Restaurant | Sharma Hotel Chail" },
      {
        property: "og:description",
        content:
          "Home-style meals, continental breakfast and vegetarian options at our on-site restaurant in Chail.",
      },
      { rel: "canonical", href: "https://sharmahotelchail.com/dining" },
    ],
  }),
  component: DiningPage,
});

function DiningPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Dining"
        title="Warm Food. Mountain Mornings."
        intro="Fresh, home-style meals served through the day at our on-site restaurant, with plenty of vegetarian options on the table."
        image={restaurantHall}
        imageAlt="Wood-panelled restaurant hall at Sharma Hotel Chail"
      >
        <GoldButton href="/contact#booking">Book Your Stay</GoldButton>
        <OutlineButton href={`https://wa.me/${HOTEL.whatsapp}`} target="_blank" tone="light">
          Ask About the Menu
        </OutlineButton>
      </PageHero>
      <Dining />
      <Testimonials />
    </SiteLayout>
  );
}
