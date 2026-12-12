import { motion } from "motion/react";
import type { ReactNode } from "react";
import { HOTEL, defaultEnquiry, telLink } from "@/lib/hotel";
import { WhatsAppIcon, PhoneIcon } from "./brand-icons";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        tone === "light" && "text-primary-foreground",
      )}
    >
      <p className={cn("eyebrow", tone === "light" ? "text-gold" : "text-primary")}>{eyebrow}</p>
      <h2
        className={cn(
          "mt-4 text-4xl leading-[1.08] sm:text-5xl",
          tone === "light" ? "text-ivory" : "text-primary",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed",
            tone === "light" ? "text-ivory/80" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.16em] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export function GoldButton({
  href,
  children,
  className,
  target,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={target ? "noopener noreferrer" : undefined}
      className={cn(base, "bg-gold text-charcoal hover:bg-gold-soft", className)}
    >
      {children}
    </a>
  );
}

export function OutlineButton({
  href,
  children,
  tone = "dark",
  className,
  target,
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  target?: string;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={target ? "noopener noreferrer" : undefined}
      className={cn(
        base,
        "border",
        tone === "light"
          ? "border-ivory/45 text-ivory hover:bg-ivory hover:text-charcoal"
          : "border-primary/25 text-primary hover:bg-primary hover:text-primary-foreground",
        className,
      )}
    >
      {children}
    </a>
  );
}

export function ContactActions({
  tone = "dark",
  context,
}: {
  tone?: "dark" | "light";
  context?: string;
}) {
  const wa = context
    ? `https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(
        `Hello ${HOTEL.name}, I would like to enquire about ${context}.`,
      )}`
    : defaultEnquiry;
  return (
    <div className="flex flex-wrap gap-3">
      <GoldButton href="/contact#booking">Book Your Stay</GoldButton>
      <OutlineButton href={wa} target="_blank" tone={tone}>
        <WhatsAppIcon className="size-3.5" /> WhatsApp
      </OutlineButton>
      <OutlineButton href={telLink} tone={tone}>
        <PhoneIcon className="size-3.5" /> Call Now
      </OutlineButton>
    </div>
  );
}
