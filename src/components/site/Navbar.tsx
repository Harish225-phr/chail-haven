import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { HOTEL, defaultEnquiry, telLink } from "@/lib/hotel";
import { navLinks } from "./nav-links";
import { WhatsAppIcon, PhoneIcon } from "./brand-icons";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open
          ? "bg-primary/95 backdrop-blur-md shadow-[0_10px_40px_-30px_black]"
          : "bg-transparent",
      )}
    >
      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold"
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
        <Link to="/" className="flex items-center gap-3 leading-tight">
          <img
            src="/favicon.png"
            alt={HOTEL.name}
            className="size-13 rounded-full object-cover sm:size-14"
          />
          <div>
            <span className="block font-['Playfair_Display',serif] text-lg font-semibold tracking-[0.14em] text-ivory sm:text-xl">
              SHARMA HOTEL
            </span>
            <span className="block text-[0.65rem] font-medium tracking-[0.45em] text-gold">CHAIL</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className={cn(
                "text-[0.7rem] uppercase tracking-[0.2em] transition-colors hover:text-gold",
                pathname === l.href ? "text-gold" : "text-ivory/80",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="/contact#booking"
            className="inline-flex items-center bg-gold px-6 py-3 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-charcoal transition-colors hover:bg-gold-soft"
          >
            Book Your Stay
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="text-ivory lg:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 z-40 bg-primary pt-20 lg:hidden"
          >
            <nav className="mt-2 flex flex-col gap-1 px-7">
              {navLinks.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    to={l.href}
                    className={cn(
                      "block border-b border-ivory/10 py-4 font-[family-name:var(--font-display)] text-3xl",
                      pathname === l.href ? "text-gold" : "text-ivory",
                    )}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-3 px-7">
              <a
                href="/contact#booking"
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
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
                <a
                  href={telLink}
                  className="flex items-center justify-center gap-2 border border-ivory/40 py-3.5 text-[0.7rem] uppercase tracking-[0.2em] text-ivory"
                >
                  <PhoneIcon className="size-4" /> Call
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
