import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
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
  const pathname = useRouterState({ select: (state) => state.location.pathname });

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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-6 bottom-0 z-10 h-0.5 origin-left rounded-full bg-gold"
        />
        <div
          className={cn(
            "flex items-center justify-between rounded-full border px-4 py-3 transition-all duration-300 sm:px-6",
            scrolled || open
              ? "border-white bg-white shadow-[0_12px_40px_-24px_rgba(9,36,43,.5)]"
              : "border-white/75 bg-white/90 shadow-[0_12px_40px_-25px_rgba(9,36,43,.4)] backdrop-blur-xl",
          )}
        >
          <Link to="/" className="shrink-0 leading-tight" aria-label="Sharma Hotel Chail home">
            <span className="block font-[family-name:var(--font-display)] text-lg tracking-[0.08em] text-primary sm:text-xl">
              SHARMA HOTEL
            </span>
            <span className="block text-[0.57rem] font-semibold tracking-[0.42em] text-gold">
              CHAIL
            </span>
          </Link>

          <nav className="hidden items-center gap-4 xl:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={cn(
                  "rounded-full px-2 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.12em] transition-colors hover:text-gold",
                  pathname === link.href ? "text-gold" : "text-primary/75",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={telLink}
              aria-label={`Call ${HOTEL.name}`}
              className="flex size-10 items-center justify-center rounded-full text-primary/80 transition-colors hover:bg-secondary hover:text-primary"
            >
              <PhoneIcon className="size-4" />
            </a>
            <a
              href="/contact#booking"
              className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white transition-all hover:-translate-y-0.5 hover:bg-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Book Your Stay
            </a>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary transition-colors hover:bg-gold/20 xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-3 top-[4.8rem] z-40 max-h-[calc(100svh-5.5rem)] overflow-y-auto rounded-3xl bg-primary p-5 shadow-2xl sm:inset-x-5 sm:top-[5.5rem] sm:p-7 xl:hidden"
          >
            <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.035 * index }}
                >
                  <Link
                    to={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={cn(
                      "block rounded-2xl border border-white/10 px-4 py-4 text-sm font-medium text-white transition-colors hover:border-gold/60 hover:bg-white/5",
                      pathname === link.href && "border-gold/70 bg-white/10 text-gold",
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <a
              href="/contact#booking"
              className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-gold px-5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-gold-soft"
            >
              Book Your Stay
            </a>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <a
                href={defaultEnquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 text-xs font-medium uppercase tracking-[0.1em] text-white hover:bg-white/10"
              >
                <WhatsAppIcon className="size-4 text-[#25D366]" /> WhatsApp
              </a>
              <a
                href={telLink}
                className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 text-xs font-medium uppercase tracking-[0.1em] text-white hover:bg-white/10"
              >
                <PhoneIcon className="size-4 text-gold" /> Call
              </a>
            </div>
            <p className="mt-4 text-center text-xs tracking-wide text-white/65">
              {HOTEL.phoneDisplay}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
