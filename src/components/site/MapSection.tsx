import { MapPin, Phone, MessageCircle, Navigation } from "lucide-react";
import { Reveal, SectionHeading, OutlineButton } from "./primitives";
import { HOTEL, telLink, waLink } from "@/lib/hotel";

export function MapSection() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Location"
          title="Find Us in Chail."
          align="center"
          intro="Quietly located near Chail Wildlife Sanctuary and Chail Palace, with easy road access and private parking on arrival."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <div className="flex h-full flex-col justify-between border border-border bg-secondary p-8">
              <div>
                <MapPin className="size-6 text-gold" strokeWidth={1.2} />
                <h3 className="mt-5 text-2xl text-primary">{HOTEL.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {HOTEL.address}
                </p>
              </div>
              <div className="mt-8 space-y-3">
                <a
                  href={telLink}
                  className="flex items-center gap-3 text-sm text-primary transition-colors hover:text-gold"
                >
                  <Phone className="size-4 text-gold" strokeWidth={1.3} />
                  {HOTEL.phoneDisplay}
                </a>
                <a
                  href={waLink(`Hello ${HOTEL.name}, I have a question.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-primary transition-colors hover:text-gold"
                >
                  <MessageCircle className="size-4 text-gold" strokeWidth={1.3} />
                  WhatsApp
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <OutlineButton href={HOTEL.mapsDirections} target="_blank" className="px-5 py-3">
                  <Navigation className="size-3.5" /> Get Directions
                </OutlineButton>
                <OutlineButton href={telLink} className="px-5 py-3">
                  <Phone className="size-3.5" /> Call Hotel
                </OutlineButton>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full min-h-[400px] border border-border">
              <iframe
                src={HOTEL.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Sharma Hotel Chail location map"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
