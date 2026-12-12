import { motion } from "motion/react";
import type { ReactNode } from "react";
import mountainHotel from "@/assets/mountain-hotel.png";
import { HOTEL } from "@/lib/hotel";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingButtons } from "./FloatingButtons";
import { WelcomeSplash } from "./WelcomeSplash";

export function SiteLayout({ children, splash = false }: { children: ReactNode; splash?: boolean }) {
  return (
    <>
      {splash ? <WelcomeSplash /> : null}
      <Navbar />
      <main className="pb-16 lg:pb-0">{children}</main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

const SEEN_KEY = "sh_chail_welcomed_v1";

export function WelcomeSplash() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    setShow(true);
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* private mode */
    }
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 2800);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  const dismiss = () => {
    setShow(false);
    document.body.style.overflow = "";
  };

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="welcome"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          onClick={dismiss}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-charcoal"
        >
          <motion.img
            src={mountainHotel}
            alt=""
            initial={{ scale: 1.15 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: 2.8, ease: "easeOut" }}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/60" />
          <div className="relative px-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[0.65rem] uppercase tracking-[0.5em] text-gold"
            >
              Welcome to
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-[family-name:var(--font-display)] text-5xl tracking-[0.12em] text-ivory sm:text-6xl"
            >
              {HOTEL.name.toUpperCase()}
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
              className="mx-auto mt-6 h-px w-24 origin-center bg-gold"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-6 text-[0.7rem] uppercase tracking-[0.35em] text-ivory/70"
            >
              Chail · Himachal Pradesh
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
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
          className="eyebrow"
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
