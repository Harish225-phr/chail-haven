import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/PageChrome";
import { Booking, MapSection } from "@/components/site/BookingMap";
import { FAQ } from "@/components/site/FAQ";
import { GoldButton, OutlineButton } from "@/components/site/primitives";
import terraceView from "@/assets/terrace-view.png";
import { HOTEL, telLink } from "@/lib/hotel";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      {
        title: "Contact & Booking | Sharma Hotel Chail, Himachal Pradesh",
      },
      {
        name: "description",
        content:
          "Contact Sharma Hotel Chail — call or WhatsApp +91 98054 47147, send a booking enquiry, or find us near Chail Wildlife Sanctuary with directions on Google Maps.",
      },
      { property: "og:title", content: "Contact & Booking | Sharma Hotel Chail" },
      {
        property: "og:description",
        content:
          "Call or WhatsApp us, send a booking enquiry, or get directions to Sharma Hotel Chail.",
      },
      { rel: "canonical", href: "https://sharmahotelchail.com/contact" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact & Booking"
        title="We're Ready When You Are."
        intro="Send your dates on WhatsApp, give us a call, or fill in the enquiry form — we usually reply within a few minutes."
        image={terraceView}
        imageAlt="Open-air terrace with panoramic Himalayan valley views at Sharma Hotel Chail"
      >
        <GoldButton href="#booking">Send Enquiry</GoldButton>
        <OutlineButton href={telLink} tone="light">
          Call {HOTEL.phoneDisplay}
        </OutlineButton>
      </PageHero>
      <Booking />
      <MapSection />
      <FAQ />
    </SiteLayout>
  );
}
