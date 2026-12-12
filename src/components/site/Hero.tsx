import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import mountainHotel from "@/assets/mountain-hotel.png";
import { defaultEnquiry, telLink } from "@/lib/hotel";
import { WhatsAppIcon, PhoneIcon } from "./brand-icons";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={mountainHotel}
          alt="Himalayan valley view near Sharma Hotel Chail, Himachal Pradesh"
          className="size-full origin-center object-cover animate-slow-zoom"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/45 to-charcoal/85" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-28 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="eyebrow"
        >
          Chail · Himachal Pradesh
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl text-[2.6rem] leading-[1.02] text-ivory sm:text-6xl lg:text-7xl"
        >
          Your Mountain Escape in Chail.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg"
        >
          Slow mornings, warm hospitality and comfortable rooms with private balconies and views
          across the hills of Himachal Pradesh.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.65 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a
            href="#booking"
            className="inline-flex min-h-12 items-center rounded-full bg-gold px-8 py-4 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-charcoal shadow-lg transition-all hover:-translate-y-0.5 hover:bg-gold-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            Book Your Stay
          </a>
          <a
            href={defaultEnquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ivory/55 px-8 py-4 text-[0.7rem] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-ivory hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <WhatsAppIcon className="size-4" /> WhatsApp Us
          </a>
          <a
            href={telLink}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ivory/55 px-8 py-4 text-[0.7rem] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-ivory hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <PhoneIcon className="size-4" /> Call Now
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute inset-x-0 bottom-7 mx-auto flex w-fit flex-col items-center gap-2 text-[0.6rem] uppercase tracking-[0.4em] text-ivory/70"
      >
        Scroll to Explore
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown className="size-4 text-gold" />
        </motion.span>
      </motion.a>
    </section>
  );
}
