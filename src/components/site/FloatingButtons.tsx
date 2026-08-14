import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import { telLink, defaultEnquiry } from "@/lib/hotel";

export function FloatingButtons() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop floating WhatsApp */}
      <AnimatePresence>
        {show ? (
          <motion.a
            href={defaultEnquiry}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed bottom-6 right-6 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
          >
            <MessageCircle className="size-6" />
          </motion.a>
        ) : null}
      </AnimatePresence>

      {/* Mobile sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-background/95 backdrop-blur-md lg:hidden">
        <a
          href={telLink}
          className="flex flex-col items-center gap-1 py-3 text-xs text-primary transition-colors hover:text-gold"
        >
          <Phone className="size-5 text-gold" strokeWidth={1.3} />
          Call
        </a>
        <a
          href={defaultEnquiry}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 border-x border-border py-3 text-xs text-primary transition-colors hover:text-gold"
        >
          <MessageCircle className="size-5 text-gold" strokeWidth={1.3} />
          WhatsApp
        </a>
        <a
          href="#booking"
          className="flex flex-col items-center gap-1 py-3 text-xs text-charcoal transition-colors hover:bg-gold-soft"
        >
          <Calendar className="size-5 text-gold" strokeWidth={1.3} />
          Book Now
        </a>
      </div>
    </>
  );
}
