import { motion } from "framer-motion";

import type { TransitionType } from "../slides";

export interface TransitionCustom {
  type: TransitionType | "fade";
  /** 1 forward, -1 back. */
  sign: 1 | -1;
  /** Extra delay while an act card dissolves. */
  delay: number;
}

type V = Record<string, string | number | object>;
const EASE = [0.7, 0, 0.2, 1];

function spec(c: TransitionCustom): { initial: V; animate: V; exit: V } {
  const d = c.delay;
  switch (c.type) {
    case "fadeBlack":
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.4, delay: d + 0.5 } },
        exit: { opacity: 0, transition: { duration: 0.4 } },
      };
    case "iris":
      return {
        initial: { clipPath: "circle(0% at 50% 50%)" },
        animate: { clipPath: "circle(75% at 50% 50%)", transition: { duration: 0.9, delay: d, ease: "easeInOut" } },
        exit: { opacity: 0, transition: { duration: 0.55 } },
      };
    case "pushRight":
      return {
        initial: { x: 1920 * c.sign, filter: "blur(14px)" },
        animate: { x: 0, filter: "blur(0px)", transition: { duration: 0.8, delay: d, ease: EASE } },
        exit: { x: -1920 * c.sign, filter: "blur(14px)", transition: { duration: 0.8, delay: d, ease: EASE } },
      };
    case "pushBottom":
      return {
        initial: { y: 1080 * c.sign },
        animate: { y: 0, transition: { duration: 0.8, delay: d, ease: EASE } },
        exit: { y: -1080 * c.sign, transition: { duration: 0.8, delay: d, ease: EASE } },
      };
    case "flip":
      return {
        initial: { rotateY: 90 * c.sign, opacity: 0 },
        animate: { rotateY: 0, opacity: 1, transition: { duration: 0.45, delay: d + 0.45, ease: "easeOut" } },
        exit: { rotateY: -90 * c.sign, opacity: 0, transition: { duration: 0.45, ease: "easeIn" } },
      };
    case "bloodCells":
      return {
        initial: { clipPath: "inset(0% 100% 0% 0%)" },
        animate: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.9, delay: d, ease: "linear" } },
        exit: { clipPath: "inset(0% 0% 0% 100%)", transition: { duration: 0.9, delay: d, ease: "linear" } },
      };
    case "dissolveUp":
      return {
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.8, delay: d } },
        exit: { opacity: 0, y: -50, transition: { duration: 0.8 } },
      };
    case "zoomThrough":
      return {
        initial: { scale: 0.2, opacity: 0 },
        animate: { scale: 1, opacity: 1, transition: { duration: 0.5, delay: d + 0.45, ease: "easeOut" } },
        exit: { scale: 8, opacity: 0, transition: { duration: 0.5, ease: "easeIn" } },
      };
    case "glitch":
    case "curtain":
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.01, delay: d + 0.08 } },
        exit: { opacity: 0, transition: { duration: 0.01, delay: d + 0.08 } },
      };
    case "slowFade":
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 1, delay: d } },
        exit: { opacity: 0, transition: { duration: 1 } },
      };
    case "morph":
    case "morphRays":
    case "morphShift":
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.55, delay: d + 0.3 } },
        exit: { opacity: 0, transition: { duration: 0.4 } },
      };
    default:
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.25 } },
        exit: { opacity: 0, transition: { duration: 0.2 } },
      };
  }
}

export const slideVariants = {
  initial: (c: TransitionCustom) => spec(c).initial,
  animate: (c: TransitionCustom) => spec(c).animate,
  exit: (c: TransitionCustom) => spec(c).exit,
};

/** One-shot overlay effects that accompany some slide transitions. */
export function TransitionFx({ custom }: { custom: TransitionCustom }) {
  const d = custom.delay;
  switch (custom.type) {
    case "fadeBlack":
      return (
        <>
          <motion.div
            className="absolute inset-0 bg-abyss"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.95, delay: d, times: [0, 0.4, 0.55, 1] }}
          />
          <motion.div
            className="absolute inset-y-0 w-[340px] -skew-x-12 bg-foreground/30 blur-2xl"
            initial={{ left: -500 }}
            animate={{ left: 2100 }}
            transition={{ duration: 0.9, delay: d + 0.1, ease: "easeInOut" }}
          />
        </>
      );
    case "bloodCells":
      return (
        <>
          {Array.from({ length: 30 }, (_, i) => {
            const off = ((i * 73) % 420) - 210;
            const y = ((i * 197) % 1080) + 10;
            const r = 46 + ((i * 31) % 62);
            return (
              <motion.div
                key={i}
                className="absolute rounded-full border-[10px] border-blood-dark bg-taxi"
                style={{ width: r * 2, height: r * 2, top: y - r, left: -r }}
                initial={{ x: off - 260 }}
                animate={{ x: off + 2180 }}
                transition={{ duration: 1.14, delay: d, ease: "linear" }}
              />
            );
          })}
        </>
      );
    case "curtain":
      return (
        <>
          {([-1, 1] as const).map((side) => (
            <motion.div
              key={side}
              className="absolute inset-y-0 w-1/2 border-glass-border bg-navy-2"
              style={side === -1 ? { left: 0, borderRightWidth: 3 } : { right: 0, borderLeftWidth: 3 }}
              initial={{ x: "0%", opacity: 0 }}
              animate={{ x: ["0%", "0%", `${side * 102}%`], opacity: [0, 1, 1] }}
              transition={{ duration: 0.95, delay: d, times: [0, 0.1, 1], ease: "easeInOut" }}
            />
          ))}
        </>
      );
    case "glitch":
      return (
        <motion.div
          className="absolute inset-0"
          style={{ background: "repeating-linear-gradient(to bottom, transparent 0 5px, color-mix(in oklab, var(--abyss) 70%, transparent) 5px 8px)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.9, 0.7, 0.9, 0] }}
          transition={{ duration: 0.5, delay: d }}
        />
      );
    case "morphRays":
      return (
        <svg className="absolute inset-0" viewBox="0 0 1920 1080" aria-hidden="true">
          {Array.from({ length: 11 }, (_, i) => {
            const a = -75 + i * 15;
            return (
              <motion.polygon
                key={i}
                points="-26,0 26,0 0,-1500"
                className="fill-sun"
                style={{ transformOrigin: "0px 0px" }}
                initial={{ x: 960, y: 1120, rotate: a, scaleY: 0, opacity: 0 }}
                animate={{ scaleY: [0, 1, 1.1], opacity: [0, 0.4, 0] }}
                transition={{ duration: 1, delay: d + 0.1 + (i % 3) * 0.05, ease: "easeOut" }}
              />
            );
          })}
        </svg>
      );
    case "morphShift":
      return (
        <motion.div
          className="absolute inset-0"
          style={{ background: "linear-gradient(100deg, var(--o2), var(--co2))" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.32, 0] }}
          transition={{ duration: 0.9, delay: d }}
        />
      );
    default:
      return null;
  }
}
