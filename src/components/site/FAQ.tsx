import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { SectionHeading } from "./primitives";

const faqs = [
  {
    q: "Is Sharma Hotel Chail family friendly?",
    a: "Yes, the property offers family-friendly rooms and facilities.",
  },
  {
    q: "Does the hotel have mountain views?",
    a: "Yes, selected rooms and balconies offer mountain views.",
  },
  {
    q: "Is Wi-Fi available?",
    a: "Yes, free Wi-Fi is available throughout the property.",
  },
  {
    q: "Is parking available?",
    a: "Yes, free private on-site parking is available for guests.",
  },
  {
    q: "Does the property have a restaurant?",
    a: "Yes, there is an on-site restaurant serving fresh meals and breakfast.",
  },
  {
    q: "Is room service available?",
    a: "Yes, room service is available for all guests.",
  },
  {
    q: "Is Chail Wildlife Sanctuary nearby?",
    a: "Yes, it is approximately 500 metres away from the property.",
  },
  {
    q: "Is Chail Palace nearby?",
    a: "Yes, Chail Palace is within a short walking distance from the hotel.",
  },
  {
    q: "What are the room prices per night?",
    a: "Standard Cosy Double rooms are ₹1,800–₹2,500 per room per night. Deluxe Balcony Mountain-View rooms are ₹2,500–₹3,200 per room per night. Please message us on WhatsApp for Family Room and Premium Valley-View rates.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Good to Know"
          title="Frequently Asked Questions."
          align="center"
          intro="Quick answers to the things guests ask us most before arriving."
        />
        <div className="mt-14 divide-y divide-border border-y border-border">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-lg text-primary">{f.q}</span>
                  <span className="shrink-0 text-gold">
                    {isOpen ? <Minus className="size-5" /> : <Plus className="size-5" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
