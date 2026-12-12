import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { HOTEL, telLink, defaultEnquiry, waLink } from "@/lib/hotel";
import { navLinks } from "./nav-links";
import { WhatsAppIcon, PhoneIcon } from "./brand-icons";

export function Footer() {
  return (
    <footer className="bg-primary text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <span className="block font-[family-name:var(--font-display)] text-xl tracking-[0.18em] text-ivory">
              SHARMA HOTEL
            </span>
            <span className="block text-[0.6rem] tracking-[0.5em] text-gold">CHAIL</span>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
              A peaceful Himalayan boutique stay in Chail, Himachal Pradesh — clean rooms, private
              balconies, mountain views and warm hospitality.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={telLink}
                aria-label={`Call ${HOTEL.name}`}
                className="flex size-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:bg-gold hover:text-charcoal hover:border-gold"
              >
                <PhoneIcon className="size-4" />
              </a>
              <a
                href={defaultEnquiry}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="flex size-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:bg-gold hover:text-charcoal hover:border-gold"
              >
                <WhatsAppIcon className="size-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.3em] text-gold">Explore</p>
            <ul className="mt-5 grid grid-cols-2 gap-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.3em] text-gold">Contact</p>
            <ul className="mt-5 space-y-4">
              <li className="flex gap-3 text-sm text-ivory/70">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.3} />
                {HOTEL.address}
              </li>
              <li>
                <a
                  href={telLink}
                  className="flex items-center gap-3 text-sm text-ivory/70 transition-colors hover:text-gold"
                >
                  <PhoneIcon className="size-4 shrink-0 text-gold" />
                  {HOTEL.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={waLink(`Hello ${HOTEL.name}, I would like to enquire about booking.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-ivory/70 transition-colors hover:text-gold"
                >
                  <WhatsAppIcon className="size-4 shrink-0 text-gold" />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/15 pt-8 sm:flex-row">
          <p className="text-xs text-ivory/50">
            &copy; {new Date().getFullYear()} {HOTEL.name}. All rights reserved.
          </p>
          <p className="text-xs text-ivory/50">Chail, Himachal Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}
