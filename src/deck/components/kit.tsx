import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

import { ACTS, type SlideData } from "../slides";

export interface SlideProps {
  step: number;
}

/** Absolute box on the 1920x1080 stage. */
export function box(left: number, top: number, width?: number, height?: number): CSSProperties {
  const s: CSSProperties = { position: "absolute", left, top };
  if (width !== undefined) s.width = width;
  if (height !== undefined) s.height = height;
  return s;
}

type From = "up" | "fade" | "zoom" | "wipe" | "right" | "down";

const HIDDEN: Record<From, Record<string, string | number>> = {
  up: { opacity: 0, y: 34 },
  down: { opacity: 0, y: -34 },
  right: { opacity: 0, x: 70 },
  fade: { opacity: 0 },
  zoom: { opacity: 0, scale: 0.3 },
  wipe: { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
};
const SHOWN: Record<From, Record<string, string | number>> = {
  up: { opacity: 1, y: 0 },
  down: { opacity: 1, y: 0 },
  right: { opacity: 1, x: 0 },
  fade: { opacity: 1 },
  zoom: { opacity: 1, scale: 1 },
  wipe: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" },
};

/** Shows or hides its children with an animation; stays mounted so stepping back restores state. */
export function Reveal({
  show,
  from = "up",
  delay = 0,
  duration,
  className,
  style,
  children,
}: {
  show: boolean;
  from?: From;
  delay?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const d = reduce ? 0.15 : (duration ?? (from === "wipe" ? 0.8 : 0.55));
  return (
    <motion.div
      className={className}
      style={style}
      initial={HIDDEN[from]}
      animate={show ? SHOWN[from] : HIDDEN[from]}
      transition={
        from === "zoom" && !reduce
          ? { type: "spring", stiffness: 240, damping: 17, delay: show ? delay : 0 }
          : { duration: show ? d : 0.25, delay: show && !reduce ? delay : 0, ease: "easeOut" }
      }
      aria-hidden={!show}
    >
      {children}
    </motion.div>
  );
}

/**
 * Renders chemistry-flavoured text: subscripts after element symbols, ion
 * charges as superscripts, "->" as a reaction arrow and "<->" as equilibrium.
 */
export function Chem({ children }: { children: string }) {
  const text = children.replace(/<->/g, "⇌").replace(/->/g, "→");
  const out: ReactNode[] = [];
  let buf = "";
  let prevKind: "letter" | "sub" | "other" = "other";
  const flush = () => {
    if (buf) out.push(buf);
    buf = "";
  };
  for (let i = 0; i < text.length; i++) {
    const c = text[i] ?? "";
    const next = text[i + 1] ?? "";
    const isLetter = /[A-Za-z)]/.test(c);
    if (/[0-9]/.test(c) && (prevKind === "letter" || prevKind === "sub")) {
      flush();
      out.push(<sub key={i}>{c}</sub>);
      prevKind = "sub";
    } else if ((c === "+" || c === "-") && prevKind !== "other" && !/[A-Za-z0-9]/.test(next)) {
      flush();
      out.push(<sup key={i}>{c === "-" ? "−" : "+"}</sup>);
      prevKind = "other";
    } else if (c === "." && /[a-z]/.test(next) && prevKind === "sub") {
      buf += "·";
      prevKind = "other";
    } else {
      buf += c;
      // lower-case words are prose, not formulae: only capitals and ")" start a subscript run
      prevKind = isLetter && (/[A-Z)]/.test(c) || prevKind === "letter") ? "letter" : "other";
      if (/[a-z]/.test(c) && prevKind !== "letter") prevKind = "other";
    }
  }
  flush();
  return <>{out}</>;
}

/** Standard header for a content slide. */
export function SlideFrame({
  data,
  children,
}: {
  data: SlideData;
  children: ReactNode;
}) {
  const act = ACTS[data.act - 1];
  return (
    <div className="slide-content">
      <div style={box(120, 100)}>
        <div className="slide-kicker font-heading font-semibold text-steel">
          Act {act?.roman} · {act?.name}
        </div>
        <h2 className="slide-title mt-3 font-heading font-bold text-foreground">{data.title}</h2>
      </div>
      {children}
    </div>
  );
}

export const TONE = {
  o2: { text: "text-o2", bg: "bg-o2", border: "border-o2", fill: "fill-o2", stroke: "stroke-o2" },
  co2: {
    text: "text-co2",
    bg: "bg-co2",
    border: "border-co2",
    fill: "fill-co2",
    stroke: "stroke-co2",
  },
} as const;
export type Tone = keyof typeof TONE;
