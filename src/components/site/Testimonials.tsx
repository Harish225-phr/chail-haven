import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "./primitives";

const themes = [
  {
    title: "Exceptional Cleanliness",
    text: "Guests consistently highlight the spotless, well-maintained rooms and tidy common areas throughout the property.",
  },
  {
    title: "Beautiful Mountain Views",
    text: "The Himalayan views from the rooms and private balconies leave a lasting impression on nearly every guest.",
  },
  {
    title: "Polite & Helpful Staff",
    text: "Warm hospitality and attentive service are mentioned again and again as a highlight of the stay.",
  },
  {
    title: "Comfortable Rooms",
    text: "Rooms are described as simple, comfortable and thoughtfully kept — everything needed for a restful night.",
  },
  {
    title: "Peaceful Location",
    text: "The quiet setting near pine forests and away from city noise makes for a genuinely relaxing escape.",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => setIndex((i) => (i + 1) % themes.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + themes.length) % themes.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Guest Experience"
          title="What Guests Appreciate Most."
          align="center"
          intro="Based on guest feedback, here are the themes that come up most often."
        />
        <div className="mt-14 text-center">
          <div className="flex items-center justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-5 fill-gold text-gold" />
            ))}
          </div>
          <p className="mt-4 text-lg text-primary">
            <span className="font-[family-name:var(--font-display)] text-3xl">4.9</span> / 5
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Based on guest feedback
          </p>
        </div>

        <div className="relative mt-12 min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <Quote className="mx-auto size-8 text-gold/50" />
              <h3 className="mt-6 text-2xl text-primary">{themes[index].title}</h3>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {themes[index].text}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-2">
          {themes.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 transition-all duration-300 ${
                i === index ? "w-8 bg-gold" : "w-1.5 bg-border"
              }`}
            />
          ))}
        </div>

        <div className="mt-8 hidden gap-3 sm:flex sm:justify-center">
          <button
            type="button"
            onClick={prev}
            className="border border-border px-5 py-2 text-xs uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={next}
            className="border border-border px-5 py-2 text-xs uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
