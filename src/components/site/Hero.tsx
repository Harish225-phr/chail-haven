import { motion } from "motion/react";
import { ChevronDown, MapPin, Mountain, Users } from "lucide-react";
import mountainHotel from "@/assets/mountain-hotel.png";
import { defaultEnquiry, telLink } from "@/lib/hotel";
import { WhatsAppIcon, PhoneIcon } from "./brand-icons";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[94svh] items-center overflow-hidden pt-24 pb-16"
    >
      <div className="absolute inset-0">
        <img
          src={mountainHotel}
          alt="Himalayan valley view near Sharma Hotel Chail, Himachal Pradesh"
          className="size-full origin-center object-cover animate-slow-zoom"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/55 via-primary/20 to-primary/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-charcoal/15" />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl justify-end px-5 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-2xl rounded-[2rem] border border-white/70 bg-background/95 p-7 shadow-[0_28px_80px_-28px_rgba(9,36,43,.55)] backdrop-blur-xl sm:p-10 lg:mr-2 lg:p-12"
        >
          <p className="eyebrow inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-primary">
            <MapPin className="size-3.5" aria-hidden="true" /> Chail · Himachal Pradesh
          </p>
          <h1 className="mt-7 max-w-xl text-[2.65rem] leading-[1.02] text-primary sm:text-6xl lg:text-7xl">
            Your Chail Escape Starts Here.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Wake to mountain air, settle into a comfortable room and take the day at your own pace
            at Sharma Hotel Chail.
          </p>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-primary/80">
            <span className="inline-flex items-center gap-2">
              <Mountain className="size-4 text-gold" aria-hidden="true" /> Balcony & hill views
            </span>
            <span className="inline-flex items-center gap-2">
              <Users className="size-4 text-gold" aria-hidden="true" /> Family friendly
            </span>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#booking"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal shadow-md transition-all hover:-translate-y-0.5 hover:bg-gold-soft hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Plan Your Stay
            </a>
            <a
              href={defaultEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary/20 bg-white/70 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-primary transition-all hover:border-[#25D366] hover:bg-[#25D366]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" /> WhatsApp
            </a>
            <a
              href={telLink}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary/20 bg-white/70 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-primary transition-all hover:border-primary/50 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <PhoneIcon className="size-4 text-primary" /> Call Us
            </a>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            Speak directly with the hotel about dates, rooms and directions.
          </p>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/35 bg-primary/60 px-4 py-2 text-[0.6rem] uppercase tracking-[0.22em] text-white backdrop-blur-sm"
      >
        Explore the hotel
        <ChevronDown className="size-4 text-gold" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
