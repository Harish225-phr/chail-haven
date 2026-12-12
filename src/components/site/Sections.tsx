import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  Star,
  Mountain,
  Users,
  MapPin,
  Wifi,
  CarFront,
  Utensils,
  BellRing,
  Bath,
  Tv,
  Laptop,
  DoorOpen,
  Coffee,
  Clock,
  Trees,
  Landmark,
  Bird,
  Sparkles,
  HeartHandshake,
  Route as RouteIcon,
} from "lucide-react";
import exterior from "@/assets/exterior.png";
import roomDeluxe from "@/assets/room-deluxe.png";
import roomFamily from "@/assets/room-family.png";
import roomBalcony from "@/assets/room-balcony.png";
import roomValleyView from "@/assets/room-valley-view.png";
import restaurantHall from "@/assets/restaurant-hall.png";
import diningArea from "@/assets/dining-area.png";
import terraceView from "@/assets/terrace-view.png";
import { Reveal, SectionHeading, GoldButton, OutlineButton, ContactActions } from "./primitives";
import { HOTEL, telLink, waLink } from "@/lib/hotel";

export function Welcome() {
  return (
    <section id="about" className="bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal>
          <div className="zoom-media relative">
            <img
              src={exterior}
              alt="Exterior of Sharma Hotel Chail with balcony rooms in Chail, Himachal Pradesh"
              loading="lazy"
              className="aspect-4/5 w-full object-cover"
            />
            <div className="absolute -bottom-6 -right-4 hidden bg-primary px-8 py-6 text-center sm:block">
              <p className="font-[family-name:var(--font-display)] text-4xl text-gold">4.9</p>
              <p className="mt-1 text-[0.6rem] uppercase tracking-[0.3em] text-ivory/70">
                Guest Rating
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Welcome"
            title="Stay Close to the Mountains."
            intro="Sharma Hotel Chail offers travellers a comfortable and peaceful stay in the scenic hills of Chail, with clean rooms, beautiful mountain views and friendly hospitality."
          />
          <Reveal delay={0.15}>
            <ul className="mt-9 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {[
                "Clean & comfortable rooms",
                "Private balconies",
                "Mountain views",
                "Family-friendly environment",
                "Free Wi-Fi",
                "Free parking",
                "On-site dining",
                "Room service",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="size-1.5 shrink-0 rotate-45 bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap gap-3">
              <GoldButton href="/rooms">Discover Our Hotel</GoldButton>
              <OutlineButton href="/contact#booking">Check Availability</OutlineButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const highlights = [
  {
    icon: Star,
    title: "4.9 Guest Rating",
    text: "Highly appreciated for cleanliness and hospitality.",
  },
  {
    icon: Mountain,
    title: "Mountain Views",
    text: "Beautiful Himalayan views from selected rooms and balconies.",
  },
  {
    icon: Users,
    title: "Family Rooms",
    text: "Comfortable accommodation for families and groups.",
  },
  { icon: MapPin, title: "Prime Chail Location", text: "Close to Chail's major attractions." },
  { icon: Wifi, title: "Free Wi-Fi", text: "Stay connected throughout your visit." },
  { icon: CarFront, title: "Free Parking", text: "Convenient on-site private parking." },
];

export function Highlights() {
  return (
    <section className="bg-secondary py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Why Guests Return"
          title="Hotel Highlights"
          align="center"
          intro="Small details, thoughtfully maintained — the reasons our guests remember their stay in the hills."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.07}>
              <div className="card-lift h-full border border-border bg-card p-8">
                <h.icon className="size-6 text-gold" strokeWidth={1.2} />
                <h3 className="mt-6 text-2xl text-primary">{h.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const rooms = [
  {
    image: roomDeluxe,
    alt: "Spacious mountain-view room with private balcony at Sharma Hotel Chail",
    name: "Balcony Mountain-View Room",
    category: "Deluxe",
    price: "₹2,500–₹3,200",
    priceNote: "Per room · per night",
    priceOnRequest: false,
    text: "A bright, spacious room opening onto a private balcony with views over the Chail hills.",
    features: ["Private balcony", "Mountain view", "Private bathroom", "Room service"],
  },
  {
    image: roomFamily,
    alt: "Family room with flat-screen TV and balcony access at Sharma Hotel Chail",
    name: "Family Room",
    category: "Family",
    price: "Ask for price",
    priceNote: "Message us for the current rate",
    priceOnRequest: true,
    text: "Comfortable space for families and groups, with a flat-screen TV and balcony access.",
    features: ["Flat-screen TV", "Family friendly", "Private bathroom", "Balcony access"],
  },
  {
    image: roomValleyView,
    alt: "Room with seating area and valley-facing balcony near Chail Palace",
    name: "Premium Valley-View Room",
    category: "Premium",
    price: "Ask for price",
    priceNote: "Message us for the current rate",
    priceOnRequest: true,
    text: "A calm retreat with a seating corner and a valley-facing balcony for slow mountain mornings.",
    features: ["Seating area", "Valley view", "Work desk", "Room service"],
  },
  {
    image: roomBalcony,
    alt: "Cosy double room with garden and forest view at Sharma Hotel Chail",
    name: "Cosy Double Room",
    category: "Standard",
    price: "₹1,800–₹2,500",
    priceNote: "Per room · per night",
    priceOnRequest: false,
    text: "A simple, well-kept double room framed by pine and forest greenery outside the window.",
    features: ["Forest view", "Private bathroom", "Work desk", "Free Wi-Fi"],
  },
];

export function Rooms() {
  return (
    <section id="rooms" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Accommodation"
          title="Rooms Made for Mountain Mornings."
          intro="Every room is kept spotless and simple, with the hills doing most of the decorating."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {rooms.map((room, i) => (
            <Reveal key={room.name} delay={i * 0.08}>
              <article className="card-lift h-full border border-border bg-card">
                <div className="zoom-media">
                  <img
                    src={room.image}
                    alt={room.alt}
                    loading="lazy"
                    className="aspect-16/11 w-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                        {room.category} room
                      </p>
                      <h3 className="mt-1 text-3xl text-primary">{room.name}</h3>
                    </div>
                    <div className="rounded-xl bg-secondary px-4 py-3 sm:text-right">
                      <p
                        className={
                          room.priceOnRequest
                            ? "text-sm font-semibold text-primary"
                            : "text-lg font-semibold leading-tight text-primary"
                        }
                      >
                        {room.price}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">{room.priceNote}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{room.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {room.features.map((f) => (
                      <li
                        key={f}
                        className="border border-border px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <GoldButton href="/contact#booking" className="px-5 py-3">
                      Book This Room
                    </GoldButton>
                    <OutlineButton
                      href={waLink(
                        room.priceOnRequest
                          ? `Hello ${HOTEL.name}, please share the current price for the ${room.name}.`
                          : `Hello ${HOTEL.name}, I would like to enquire about the ${room.name}.`,
                      )}
                      target="_blank"
                      className="px-5 py-3"
                    >
                      {room.priceOnRequest ? "Ask price" : "WhatsApp"}
                    </OutlineButton>
                    <OutlineButton href={telLink} className="px-5 py-3">
                      Call Now
                    </OutlineButton>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MountainExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1.3]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={terraceView}
          alt="Terrace overlooking the Himalayan valley at Chail, Himachal Pradesh"
          loading="lazy"
          className="size-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-charcoal/65" />
      <div className="relative mx-auto max-w-7xl px-5 py-32 lg:px-10 lg:py-44">
        <SectionHeading
          eyebrow="Mountain View Experience"
          title="Wake Up to Chail."
          tone="light"
          intro="Enjoy peaceful mornings, fresh mountain air and scenic Himalayan views from the comfort of your room or private balcony."
        />
        <div className="mt-12 grid gap-px overflow-hidden border border-ivory/15 sm:grid-cols-3">
          {[
            "Sunrise",
            "Mountain views",
            "Balcony relaxation",
            "Fresh air",
            "Photography",
            "Peaceful evenings",
          ].map((item, i) => (
            <Reveal key={item} delay={i * 0.06}>
              <div className="glass-dark h-full px-7 py-8">
                <p className="font-[family-name:var(--font-display)] text-2xl text-ivory">{item}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ChailStory() {
  return (
    <section id="chail" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-10">
        <div>
          <SectionHeading
            eyebrow="The Destination"
            title="Discover the Quiet Side of Chail."
            intro="Chail sits high above the noise — a small hill town wrapped in deodar and pine, where evenings arrive slowly and the air smells of resin and rain."
          />
          <Reveal delay={0.15}>
            <div className="mt-10 space-y-6 text-sm leading-relaxed text-muted-foreground">
              <p>
                Walk out past the pine forests and the paths open into long mountain views. Village
                life carries on gently around you — local shops, hill cuisine, and the unhurried
                rhythm of Himachal.
              </p>
              <p>
                Wildlife moves through the surrounding sanctuary, and heritage lingers in the old
                palace grounds nearby. Staying here is less about ticking off sights and more about
                slowing down enough to notice them.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                icon: Trees,
                t: "Pine Forests",
                d: "Deodar and pine trails right on the doorstep.",
              },
              {
                icon: Mountain,
                t: "Mountain Landscapes",
                d: "Layered ridgelines in every direction.",
              },
              { icon: RouteIcon, t: "Peaceful Walks", d: "Quiet roads made for morning strolls." },
              { icon: Sparkles, t: "Local Culture", d: "Himachali warmth, food and craft." },
              { icon: Bird, t: "Wildlife", d: "Birdlife and forest fauna close by." },
              { icon: Landmark, t: "Heritage", d: "Royal history within walking distance." },
            ].map((c) => (
              <div key={c.t} className="card-lift h-full border border-border bg-card p-7">
                <c.icon className="size-5 text-gold" strokeWidth={1.2} />
                <h3 className="mt-5 text-xl text-primary">{c.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Attractions() {
  const cards = [
    {
      title: "Chail Wildlife Sanctuary",
      distance: "Approximately 500 metres from the property",
      points: ["Wildlife", "Forest trails", "Himalayan nature", "Birdwatching"],
    },
    {
      title: "Chail Palace",
      distance: "A short walk from the property",
      points: ["Heritage architecture", "Royal history", "Scenic surroundings"],
    },
  ];
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading eyebrow="Nearby" title="Attractions Within Reach." align="center" />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <article className="card-lift flex h-full flex-col justify-between border border-primary/15 bg-primary p-10">
                <div>
                  <p className="eyebrow text-gold">{c.distance}</p>
                  <h3 className="mt-5 text-4xl text-ivory">{c.title}</h3>
                  <ul className="mt-7 space-y-2">
                    {c.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-sm text-ivory/75">
                        <span className="size-1.5 rotate-45 bg-gold" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-10">
                  <OutlineButton
                    href={HOTEL.mapsDirections}
                    target="_blank"
                    tone="light"
                    className="px-6 py-3"
                  >
                    Explore
                  </OutlineButton>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Dining() {
  return (
    <section id="dining" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div className="order-2 lg:order-1">
          <SectionHeading
            eyebrow="Dining"
            title="Warm Food. Mountain Mornings."
            intro="Our on-site restaurant serves fresh, home-style meals through the day, with a continental breakfast to start it and plenty of vegetarian options on the table."
          />
          <Reveal delay={0.15}>
            <ul className="mt-9 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Utensils, t: "On-site restaurant" },
                { icon: Coffee, t: "Continental breakfast" },
                { icon: Trees, t: "Vegetarian options" },
                { icon: Sparkles, t: "Fresh meals" },
                { icon: Users, t: "Comfortable dining" },
                { icon: BellRing, t: "Room service" },
              ].map((f) => (
                <li key={f.t} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <f.icon className="size-4 text-gold" strokeWidth={1.3} />
                  {f.t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-10">
              <ContactActions context="dining and breakfast" />
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="order-1 lg:order-2">
          <div className="grid gap-5">
            <div className="zoom-media">
              <img
                src={restaurantHall}
                alt="Wood-panelled restaurant hall at Sharma Hotel Chail"
                loading="lazy"
                className="aspect-16/10 w-full object-cover"
              />
            </div>
            <div className="zoom-media">
              <img
                src={diningArea}
                alt="Elegant indoor dining seating at Sharma Hotel Chail"
                loading="lazy"
                className="aspect-16/9 w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const facilities = [
  { icon: Wifi, t: "Free Wi-Fi" },
  { icon: CarFront, t: "Free Private Parking" },
  { icon: Clock, t: "24-Hour Front Desk" },
  { icon: BellRing, t: "Room Service" },
  { icon: Bath, t: "Private Bathrooms" },
  { icon: Tv, t: "Flat-Screen TV" },
  { icon: Laptop, t: "Work Desks" },
  { icon: DoorOpen, t: "Balconies" },
  { icon: Mountain, t: "Mountain Views" },
  { icon: Utensils, t: "Restaurant" },
  { icon: Coffee, t: "Breakfast" },
  { icon: Users, t: "Family Rooms" },
];

export function Facilities() {
  return (
    <section id="facilities" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading eyebrow="Facilities" title="Everything Taken Care Of." align="center" />
        <div className="mt-14 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3 lg:grid-cols-4">
          {facilities.map((f, i) => (
            <Reveal key={f.t} delay={i * 0.04}>
              <div className="flex h-full flex-col items-center gap-4 bg-card px-5 py-10 text-center transition-colors hover:bg-secondary">
                <f.icon className="size-6 text-gold" strokeWidth={1.1} />
                <p className="text-sm tracking-wide text-primary">{f.t}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyStay() {
  const blocks = [
    {
      icon: Sparkles,
      t: "Clean & Comfortable",
      d: "Well-maintained rooms designed for a relaxing stay.",
    },
    {
      icon: Mountain,
      t: "Scenic Views",
      d: "Beautiful mountain scenery surrounding the property.",
    },
    {
      icon: HeartHandshake,
      t: "Friendly Hospitality",
      d: "Polite and helpful staff, always close at hand.",
    },
    { icon: Users, t: "Family Friendly", d: "A comfortable, safe environment for families." },
    { icon: MapPin, t: "Convenient Location", d: "Easy access to Chail's best-known attractions." },
    { icon: CarFront, t: "Easy Arrival", d: "Private on-site parking for road travellers." },
  ];
  return (
    <section className="bg-primary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Why Stay With Us"
          title="Everything You Need for a Peaceful Mountain Stay."
          tone="light"
        />
        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {blocks.map((b, i) => (
            <Reveal key={b.t} delay={i * 0.07}>
              <div className="border-t border-ivory/15 pt-7">
                <b.icon className="size-5 text-gold" strokeWidth={1.2} />
                <h3 className="mt-5 text-2xl text-ivory">{b.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">{b.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
