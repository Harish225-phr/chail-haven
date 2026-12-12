import { Reveal, SectionHeading } from "./primitives";
import exterior from "@/assets/exterior.png";
import roomDeluxe from "@/assets/room-deluxe.png";
import restaurantHall from "@/assets/restaurant-hall.png";
import roomFamily from "@/assets/room-family.png";
import mountainHotel from "@/assets/mountain-hotel.png";
import roomBalcony from "@/assets/room-balcony.png";
import diningArea from "@/assets/dining-area.png";
import roomValleyView from "@/assets/room-valley-view.png";
import terraceView from "@/assets/terrace-view.png";
import banner1 from "@/assets/banner1.png";
import banner2 from "@/assets/banner2.png";
import banner3 from "@/assets/banner3.png";
import dinning from "@/assets/dinning.png";

const shots = [
  { src: exterior, alt: "Sharma Hotel Chail Inn building exterior with balconies" },
  { src: roomDeluxe, alt: "Bright guest room with double bed at Sharma Hotel Chail" },
  { src: restaurantHall, alt: "Wood-panelled dining hall at Sharma Hotel Chail" },
  { src: roomFamily, alt: "Family room with flat-screen TV at Sharma Hotel Chail" },
  { src: mountainHotel, alt: "Chail Palace and Himalayan hillside near the hotel" },
  { src: roomBalcony, alt: "Guest bed with forest view through the window" },
  { src: diningArea, alt: "Restaurant seating with green velvet chairs" },
  { src: roomValleyView, alt: "Room with balcony access and mountain views" },
  { src: terraceView, alt: "Open-air terrace with panoramic Himalayan valley views" },
  { src: banner1, alt: "Scenic mountain views around Sharma Hotel Chail" },
  { src: banner2, alt: "Peaceful pine forest and valley landscape in Chail" },
  { src: banner3, alt: "Himalayan hill station backdrop near Sharma Hotel Chail" },
  { src: dinning, alt: "Warm indoor dining setting at Sharma Hotel Chail" },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Gallery"
          title="A Look Around the Property."
          align="center"
          intro="Rooms, dining spaces, the building and the views that surround it."
        />
        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {shots.map((s, i) => (
            <Reveal key={s.alt} delay={(i % 3) * 0.08}>
              <figure className="zoom-media break-inside-avoid">
                <img src={s.src} alt={s.alt} loading="lazy" className="w-full object-cover" />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
