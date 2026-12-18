import { motion, useReducedMotion } from "framer-motion";

import { Chem, Reveal, TONE, type Tone } from "./kit";

/** Passport-style fact card: header strip with a stamp, one line revealed per step. */
export function PassportCard({
  header,
  stamp,
  lines,
  step,
  tone,
  flipIn = false,
}: {
  header: string;
  stamp: string;
  lines: string[];
  step: number;
  tone: Tone;
  flipIn?: boolean;
}) {
  const reduce = useReducedMotion();
  const t = TONE[tone];
  return (
    <div style={{ perspective: 1600 }} className="h-full w-full">
      <motion.div
        className="glass h-full w-full overflow-hidden"
        initial={reduce ? { opacity: 0 } : flipIn ? { opacity: 0, rotateY: -95 } : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, rotateY: 0, y: 0 }}
        transition={{ duration: reduce ? 0.15 : 0.9, delay: reduce ? 0 : 0.35, ease: "easeOut" }}
      >
        <div className={`relative flex h-[104px] items-center px-12 ${t.bg}`}>
          <span className="slide-body-sm font-heading font-bold tracking-[0.12em] text-background">
            <Chem>{header}</Chem>
          </span>
          <motion.div
            className={`absolute right-10 top-5 flex h-[132px] w-[132px] items-center justify-center rounded-full border-[6px] border-dashed bg-background ${t.border} ${t.text}`}
            initial={{ scale: reduce ? 1 : 3.2, opacity: 0, rotate: -14 }}
            animate={{ scale: 1, opacity: 1, rotate: -14 }}
            transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 420, damping: 15, delay: 1.25 }}
          >
            <span className="slide-body-lg font-heading font-bold">
              <Chem>{stamp}</Chem>
            </span>
          </motion.div>
        </div>
        <ul className="flex flex-col gap-7 px-12 pt-16">
          {lines.map((line, i) => (
            <li key={line}>
              <Reveal show={step >= i + 1} from="right" className="flex items-center gap-6">
                <span className={`h-4 w-4 shrink-0 rounded-full ${t.bg}`} />
                <span className="slide-body-lg text-foreground">
                  <Chem>{line}</Chem>
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
