import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SkipForward } from "lucide-react";
import mountainHotel from "@/assets/mountain-hotel.png";
import { HOTEL } from "@/lib/hotel";

const SEEN_KEY = "sh_chail_welcomed_v1";
const INTRO_DURATION_MS = 2500;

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

    try {
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch {
      // The intro still works when browser storage is unavailable.
    }

    setShow(true);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => setShow(false), INTRO_DURATION_MS);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const dismiss = () => setShow(false);

  useEffect(() => {
    if (!show) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [show]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = "";
      }}
    >
      {show ? (
        <motion.div
          key="welcome"
          role="dialog"
          aria-modal="true"
          aria-label={`Welcome to ${HOTEL.name}`}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
          onClick={dismiss}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-charcoal"
        >
          <motion.img
            src={mountainHotel}
            alt=""
            initial={{ scale: 1.12 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: INTRO_DURATION_MS / 1000, ease: "easeOut" }}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/45 via-charcoal/55 to-charcoal/80" />
          <div className="relative px-6 text-center" onClick={(event) => event.stopPropagation()}>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="text-[0.65rem] uppercase tracking-[0.48em] text-gold"
            >
              Welcome to
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-[family-name:var(--font-display)] text-4xl tracking-[0.1em] text-ivory sm:text-6xl"
            >
              {HOTEL.name.toUpperCase()}
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.62, ease: "easeOut" }}
              className="mx-auto mt-6 h-px w-24 origin-center bg-gold"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.8 }}
              className="mt-6 text-[0.7rem] uppercase tracking-[0.32em] text-ivory/80"
            >
              A quieter kind of mountain stay · Chail, Himachal Pradesh
            </motion.p>
            <button
              type="button"
              onClick={dismiss}
              className="mx-auto mt-9 inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/40 px-5 text-xs uppercase tracking-[0.16em] text-ivory/80 transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <SkipForward className="size-3.5" aria-hidden="true" />
              Skip intro
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
