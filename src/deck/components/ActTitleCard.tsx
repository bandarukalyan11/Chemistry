import { motion, useReducedMotion } from "framer-motion";

import { ACTS } from "../slides";

/** 2.5 second cinematic overlay shown when entering a new act. */
export function ActTitleCard({ act }: { act: number }) {
  const reduce = useReducedMotion();
  const info = ACTS[act - 1];
  if (!info) return null;
  return (
    <motion.div
      className="absolute inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-abyss"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.15 : 0.5 }}
      data-testid="act-card"
    >
      <motion.div
        className="absolute select-none font-heading font-bold text-foreground"
        style={{ fontSize: 760, lineHeight: 1 }}
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 0.06, scale: 1 }}
        transition={{ duration: reduce ? 0.15 : 2.4, ease: "easeOut" }}
        aria-hidden="true"
      >
        {info.roman}
      </motion.div>
      <motion.div
        className="slide-kicker font-heading font-semibold text-co2"
        initial={{ opacity: 0, letterSpacing: "0.6em" }}
        animate={{ opacity: 1, letterSpacing: "0.3em" }}
        transition={{ duration: reduce ? 0.15 : 1.1, delay: reduce ? 0 : 0.25 }}
        style={{ fontSize: 34 }}
      >
        Act {info.roman}
      </motion.div>
      <div className="relative mt-8 overflow-hidden px-10 py-3">
        <motion.h2
          className="slide-hero font-heading font-bold text-foreground"
          style={{ fontSize: 112 }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0.15 : 0.9, delay: reduce ? 0 : 0.55 }}
        >
          {info.name}
        </motion.h2>
        {!reduce && (
          <motion.span
            className="absolute inset-y-0 w-[260px] -skew-x-12 bg-foreground/35 blur-xl"
            initial={{ left: "-30%" }}
            animate={{ left: "115%" }}
            transition={{ duration: 1.1, delay: 0.9, ease: "easeInOut" }}
          />
        )}
      </div>
      <div className="slide-chrome absolute bottom-16 text-steel">Press any key to skip</div>
    </motion.div>
  );
}
