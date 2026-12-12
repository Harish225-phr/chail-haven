import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/PageChrome";
import { Welcome, Highlights, WhyStay } from "@/components/site/Sections";
import { Testimonials } from "@/components/site/Testimonials";
import { GoldButton, OutlineButton } from "@/components/site/primitives";
import exterior from "@/assets/exterior.png";
import { HOTEL } from "@/lib/hotel";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: "About Us | Sharma Hotel Chail, Himachal Pradesh",
      },
      {
        name: "description",
        content:
          "Learn about Sharma Hotel Chail — a peaceful Himalayan boutique hotel in Chail with clean rooms, private mountain-view balconies, free Wi-Fi, parking and warm Himachali hospitality.",
      },
      { property: "og:title", content: "About Us | Sharma Hotel Chail" },
      {
        property: "og:description",
        content:
          "A peaceful Himalayan boutique stay in Chail — clean rooms, mountain views and warm hospitality.",
      },
      { rel: "canonical", href: "https://sharmahotelchail.com/about" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Us"
        title="A Small Hotel with a Big View."
        intro="Sharma Hotel Chail is a family-run stay in the hills of Chail, Himachal Pradesh — kept simple, spotless and welcoming."
        image={exterior}
        imageAlt="Exterior of Sharma Hotel Chail with balcony rooms in Chail, Himachal Pradesh"
      >
        <GoldButton href="/contact#booking">Book Your Stay</GoldButton>
        <OutlineButton
          href={`https://wa.me/${HOTEL.whatsapp}`}
          target="_blank"
          tone="light"
        >
          WhatsApp Us
        </OutlineButton>
      </PageHero>
      <Welcome />
      <Highlights />
      <WhyStay />
      <Testimonials />
    </SiteLayout>
  );
}
