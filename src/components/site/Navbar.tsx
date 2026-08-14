import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { HOTEL, defaultEnquiry, telLink } from "@/lib/hotel";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Rooms", href: "#rooms" },
  { label: "Dining", href: "#dining" },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Chail", href: "#chail" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "bg-primary/95 backdrop-blur-md shadow-[0_10px_40px_-30px_black]" : "bg-transparent",
      )}
    >
      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold"
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
        <a href="#home" className="leading-tight">
          <span className="block font-[family-name:var(--font-display)] text-lg tracking-[0.18em] text-ivory sm:text-xl">
            SHARMA HOTEL
          </span>
          <span className="block text-[0.6rem] tracking-[0.5em] text-gold">CHAIL</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.7rem] uppercase tracking-[0.2em] text-ivory/80 transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#booking"
            className="inline-flex items-center bg-gold px-6 py-3 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-charcoal transition-colors hover:bg-gold-soft"
          >
            Book Your Stay
          </a>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="text-ivory lg:hidden"
        >
          <Menu className="size-6" />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-primary lg:hidden"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="text-[0.6rem] tracking-[0.5em] text-gold">CHAIL</span>
              <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
                <X className="size-6 text-ivory" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-1 px-7">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="border-b border-ivory/10 py-4 font-[family-name:var(--font-display)] text-3xl text-ivory"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-3 px-7">
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="bg-gold py-4 text-center text-[0.7rem] uppercase tracking-[0.24em] text-charcoal"
              >
                Book Your Stay
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={defaultEnquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border border-ivory/40 py-3.5 text-[0.7rem] uppercase tracking-[0.2em] text-ivory"
                >
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
                <a
                  href={telLink}
                  className="flex items-center justify-center gap-2 border border-ivory/40 py-3.5 text-[0.7rem] uppercase tracking-[0.2em] text-ivory"
                >
                  <Phone className="size-4" /> Call
                </a>
              </div>
              <p className="pt-2 text-center text-xs tracking-widest text-ivory/50">
                {HOTEL.phoneDisplay}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
