import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingButtons } from "./FloatingButtons";
import { WelcomeSplash } from "./WelcomeSplash";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <WelcomeSplash />
      <Navbar />
      <main className="pb-16 lg:pb-0">{children}</main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative flex min-h-[62svh] items-end overflow-hidden">
      <div className="absolute inset-0">
        <img src={image} alt={imageAlt} className="size-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/50 to-charcoal/85" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-40 pb-20 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="eyebrow text-gold"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-3xl text-4xl leading-[1.06] text-ivory sm:text-6xl"
        >
          {title}
        </motion.h1>
        {intro ? (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/85"
          >
            {intro}
          </motion.p>
        ) : null}
        {children ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            {children}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
