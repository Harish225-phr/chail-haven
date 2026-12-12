import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/PageChrome";
import { ChailStory, Attractions, MountainExperience } from "@/components/site/Sections";
import { GoldButton, OutlineButton } from "@/components/site/primitives";
import mountainHotel from "@/assets/mountain-hotel.png";
import { HOTEL } from "@/lib/hotel";

export const Route = createFileRoute("/chail")({
  head: () => ({
    meta: [
      {
        title: "Explore Chail | Chail Wildlife Sanctuary & Chail Palace",
      },
      {
        name: "description",
        content:
          "Discover Chail, Himachal Pradesh — pine forests, Chail Wildlife Sanctuary 500 m away, the heritage Chail Palace, mountain walks and quiet hill-town life around Sharma Hotel Chail.",
      },
      { property: "og:title", content: "Explore Chail | Sharma Hotel Chail" },
      {
        property: "og:description",
        content:
          "Pine forests, the Chail Wildlife Sanctuary and heritage Chail Palace — discover the quiet side of Chail.",
      },
      { rel: "canonical", href: "https://sharmahotelchail.com/chail" },
    ],
  }),
  component: ChailPage,
});

function ChailPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Explore Chail"
        title="Discover the Quiet Side of Chail."
        intro="A small hill town wrapped in deodar and pine, high above the noise — with the sanctuary and the old palace grounds close by."
        image={mountainHotel}
        imageAlt="Chail Palace and Himalayan hillside near Sharma Hotel Chail"
      >
        <GoldButton href="/contact#booking">Book Your Stay</GoldButton>
        <OutlineButton href={HOTEL.mapsDirections} target="_blank" tone="light">
          Get Directions
        </OutlineButton>
      </PageHero>
      <ChailStory />
      <Attractions />
      <MountainExperience />
    </SiteLayout>
  );
}
