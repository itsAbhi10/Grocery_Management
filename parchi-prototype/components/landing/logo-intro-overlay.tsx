"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NityaGlyph } from "@/components/parchi-logo";
import { BRAND } from "@/lib/brand";
import { useParchiStore } from "@/lib/store";

export function LogoIntroOverlay({
  onRevealReady,
}: {
  onRevealReady: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const language = useParchiStore((s) => s.language);
  const [phase, setPhase] = useState<"intro" | "dock" | "done">("done");

  useEffect(() => {
    const alreadyPlayed =
      typeof window !== "undefined" &&
      sessionStorage.getItem("nitya-intro-played") === "1";

    if (prefersReduced || alreadyPlayed) {
      const t0 = setTimeout(() => onRevealReady(), 0);
      return () => clearTimeout(t0);
    }

    const tStart = setTimeout(() => setPhase("intro"), 0);
    const t1 = setTimeout(() => {
      setPhase("dock");
      onRevealReady();
    }, 1050);

    const t2 = setTimeout(() => {
      setPhase("done");
      sessionStorage.setItem("nitya-intro-played", "1");
    }, 2200);

    return () => {
      clearTimeout(tStart);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [prefersReduced, onRevealReady]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="nitya-intro-overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "dock" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#F1EEEA]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0, x: 0, y: 0 }}
            animate={
              phase === "intro"
                ? { scale: 1.25, opacity: 1, x: 0, y: 0 }
                : { scale: 0.65, opacity: 0, x: "-38vw", y: "-40vh" }
            }
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-3 text-center"
          >
            <div className="flex items-center gap-3">
              <NityaGlyph size={52} />
              <span className="font-display text-5xl font-bold tracking-tight text-[#31310F]">
                {language === "hi" ? BRAND.nameHi : BRAND.name}
              </span>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: phase === "intro" ? 1 : 0, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="text-sm font-medium tracking-wide text-[#5C5B44]"
            >
              {language === "hi" ? BRAND.taglineHi : BRAND.tagline}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
