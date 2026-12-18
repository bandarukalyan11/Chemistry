import { motion, useReducedMotion } from "framer-motion";

import { CO2Molecule, O2Molecule } from "./Molecules";

/** Where a traveller sits on the 1920x1080 stage: centre x/y, scale, opacity. */
export interface Target {
  x: number;
  y: number;
  s: number;
  o: number;
  r?: number;
  wave?: boolean;
  dur?: number;
}

const T = (x: number, y: number, s: number, o: number, extra: Partial<Target> = {}): Target => ({
  x,
  y,
  s,
  o,
  ...extra,
});

/**
 * Blue and Teal live on one layer above the slides, so they glide, resize and
 * recolour between slides (the "morph") instead of being cut.
 */
export function actorTargets(slide: number, step: number): { blue: Target; teal: Target } {
  switch (slide) {
    case 0:
      return { blue: T(700, 270, 1.5, 1), teal: T(1220, 270, 1.3, 1) };
    case 1:
      return {
        blue: T(step >= 2 ? 480 : 430, 420, 1.1, 1),
        teal: T(step >= 3 ? 1400 : 1330, 420, 1, 1),
      };
    case 2:
      return { blue: T(430, 560, 2.2, 1, { r: step >= 6 ? 360 : 0 }), teal: T(1490, 275, 0.6, 0) };
    case 3:
      return { blue: T(1490, 275, 0.8, 1), teal: T(1490, 275, 0.6, 0) };
    case 4:
      return { blue: T(430, 560, 1.8, 0), teal: T(430, 560, 1.8, 1) };
    case 5:
      return { blue: T(430, 560, 1, 0), teal: T(1640, 275, 0.7, 1) };
    case 6:
      return {
        blue: step >= 2 ? T(1178, 498, 0.24, 1) : T(step >= 1 ? 720 : 380, 500, 0.9, 1),
        teal: step >= 3 ? T(430, 620, 0.8, 1) : T(1340, 498, 0.2, 1),
      };
    case 7:
      return { blue: T(430, 540, 0.3, 0), teal: T(430, 540, 0.3, 0) };
    case 8:
      return {
        blue: T(150, 540, 0.5, 0),
        teal: step >= 4 ? T(1150, 360, 0.7, 1) : T(900, 560, 0.2, 0),
      };
    case 9:
      return {
        blue: T(300, 360, 0.3, 0),
        teal: step >= 4 ? T(1680, 530, 0.5, 1, { dur: 1.8 }) : T(140, 700, 0.5, 0),
      };
    case 10:
      return {
        blue: step >= 2 && step < 5 ? T(860, 630, 0.5, 1, { r: 25 }) : T(570, 495, 0.26, 1),
        teal: T(300, 540, 0.5, 0),
      };
    case 11:
      return { blue: T(295, 540, 0.5, 0), teal: T(295, 540, 0.5, 0) };
    case 12:
      return {
        blue: step >= 5 ? T(250, 815, 0.55, 1) : T(960, 815, 0.55, 1),
        teal: T(295, 540, 1, 0),
      };
    case 13:
      return { blue: T(295, 540, 1.2, 0), teal: T(960, 845, 0.5, 1) };
    case 14:
      return step >= 11
        ? { blue: T(230, 330, 1.3, 1, { wave: true }), teal: T(1690, 330, 1.15, 1, { wave: true }) }
        : { blue: T(880, 95, 0.5, 1), teal: T(1050, 95, 0.45, 1) };
    default:
      return { blue: T(-320, 270, 1.5, 0), teal: T(2240, 270, 1.3, 0) };
  }
}

function Actor({ kind, t, still }: { kind: "blue" | "teal"; t: Target; still: boolean }) {
  const reduce = useReducedMotion();
  const quiet = still || reduce === true;
  const w = kind === "blue" ? 240 : 300;
  const h = kind === "blue" ? 140 : 120;
  const dur = quiet ? 0 : (t.dur ?? 0.95);
  const ease = [0.45, 0, 0.2, 1] as const;
  return (
    <>
      {!quiet &&
        [3, 2, 1].map((i) => (
          <motion.div
            key={i}
            className={`absolute left-0 top-0 rounded-full ${kind === "blue" ? "bg-o2" : "bg-co2"}`}
            style={{ width: 80, height: 80, marginLeft: -40, marginTop: -40, filter: "blur(16px)" }}
            initial={false}
            animate={{ x: t.x, y: t.y, scale: t.s * (1 - i * 0.12), opacity: (t.o * 0.55) / i }}
            transition={{ duration: dur, delay: i * 0.085, ease }}
          />
        ))}
      <motion.div
        className="absolute left-0 top-0"
        style={{ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2 }}
        initial={false}
        animate={{ x: t.x, y: t.y, scale: t.s, rotate: t.r ?? 0, opacity: t.o }}
        transition={{ duration: dur, ease }}
      >
        <div className={t.wave ? "wave" : "floaty"}>
          {kind === "blue" ? <O2Molecule face /> : <CO2Molecule face />}
        </div>
      </motion.div>
    </>
  );
}

export function Actors({ slide, step, still = false }: { slide: number; step: number; still?: boolean }) {
  const { blue, teal } = actorTargets(slide, step);
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
      <Actor kind="teal" t={teal} still={still} />
      <Actor kind="blue" t={blue} still={still} />
    </div>
  );
}
