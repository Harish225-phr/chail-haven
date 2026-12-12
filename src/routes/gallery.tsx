import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/PageChrome";
import { Gallery as GallerySection } from "@/components/site/Gallery";
import { GoldButton, OutlineButton } from "@/components/site/primitives";
import terraceView from "@/assets/terrace-view.png";
import { HOTEL } from "@/lib/hotel";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      {
        title: "Photo Gallery | Sharma Hotel Chail, Himachal Pradesh",
      },
      {
        name: "description",
        content:
          "Browse photos of Sharma Hotel Chail — rooms with mountain-view balconies, the restaurant, dining spaces, terraces and Himalayan scenery around Chail, Himachal Pradesh.",
      },
      { property: "og:title", content: "Photo Gallery | Sharma Hotel Chail" },
      {
        property: "og:description",
        content:
          "Photos of rooms, dining spaces, terraces and Himalayan views around Sharma Hotel Chail.",
      },
      { rel: "canonical", href: "https://sharmahotelchail.com/gallery" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Gallery"
        title="A Look Around the Property."
        intro="Rooms, dining spaces, the building and the views that surround it — a small visual tour before you arrive."
        image={terraceView}
        imageAlt="Open-air terrace with panoramic Himalayan valley views at Sharma Hotel Chail"
      >
        <GoldButton href="/contact#booking">Book Your Stay</GoldButton>
        <OutlineButton href={`https://wa.me/${HOTEL.whatsapp}`} target="_blank" tone="light">
          WhatsApp Us
        </OutlineButton>
      </PageHero>
      <GallerySection />
    </SiteLayout>
  );
}
