import { motion, useReducedMotion } from "framer-motion";

import type { Bubble } from "../slides";
import { Chem } from "./kit";

const NAME: Record<Bubble["who"], { label: string; cls: string }> = {
  BLUE: { label: "Blue", cls: "text-o2" },
  TEAL: { label: "Teal", cls: "text-co2" },
  HAEMO: { label: "Haemo", cls: "text-taxi" },
  CO: { label: "CO", cls: "text-coral" },
};

const TAIL: Record<Bubble["tail"], { origin: string; cls: string }> = {
  bl: { origin: "0% 100%", cls: "-bottom-3 left-8" },
  br: { origin: "100% 100%", cls: "-bottom-3 right-8" },
  tl: { origin: "0% 0%", cls: "-left-3 top-8" },
  tr: { origin: "100% 0%", cls: "-right-3 top-8" },
};

/** Rounded bubble with a tail that pops in with a spring next to a character. */
export function SpeechBubble({ bubble }: { bubble: Bubble }) {
  const reduce = useReducedMotion();
  const who = NAME[bubble.who];
  const tail = TAIL[bubble.tail];
  return (
    <motion.div
      className="absolute z-30 max-w-[470px] rounded-[32px] bg-foreground px-8 py-5 shadow-2xl"
      style={{ left: bubble.left, top: bubble.top, transformOrigin: tail.origin, ...(bubble.width ? { width: bubble.width } : {}) }}
      initial={{ scale: reduce ? 1 : 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: reduce ? 1 : 0.4, opacity: 0, transition: { duration: 0.2 } }}
      transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 380, damping: 16, delay: 0.5 }}
    >
      <span className={`absolute h-7 w-7 rotate-45 bg-foreground ${tail.cls}`} />
      <div className={`slide-kicker font-heading font-bold ${who.cls}`} style={{ filter: "brightness(0.72)" }}>
        {who.label}
      </div>
      <div className="slide-body-sm relative mt-1 font-medium text-background">
        <Chem>{bubble.text}</Chem>
      </div>
    </motion.div>
  );
}
