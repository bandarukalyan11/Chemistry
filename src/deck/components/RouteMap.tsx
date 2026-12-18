import { motion, useReducedMotion } from "framer-motion";

import { ROUTE_STAGES } from "../slides";

const W = 1680;
const PAD = 90;
const xOf = (pos: number) => PAD + (pos / 3) * (W - PAD * 2);

/** Journey strip: Lungs -> Blood -> Cells -> Back to Lungs, with a glowing dot and a short trail. */
export function RouteMap({ pos, visible, danger }: { pos: number; visible: boolean; danger: boolean }) {
  const reduce = useReducedMotion();
  const x = xOf(pos);
  const tone = danger ? "bg-coral" : "bg-co2";
  return (
    <motion.div
      className="absolute"
      style={{ left: 120, top: 910, width: W, height: 64 }}
      initial={false}
      animate={{
        clipPath: visible ? "inset(-20px 0% -20px 0%)" : "inset(-20px 100% -20px 0%)",
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: reduce ? 0.15 : 0.9, ease: "easeInOut" }}
      aria-hidden={!visible}
    >
      <div className="absolute h-[3px] rounded bg-glass-border" style={{ left: PAD, right: PAD, top: 14 }} />
      {ROUTE_STAGES.map((name, i) => (
        <div key={name} className="absolute flex -translate-x-1/2 flex-col items-center" style={{ left: xOf(i), top: 6 }}>
          <span className="h-[18px] w-[18px] rounded-full border-[3px] border-steel bg-background" />
          <span className="slide-chrome mt-2 font-medium text-mist">{name}</span>
        </div>
      ))}
      <motion.div
        className="absolute top-[15px]"
        initial={false}
        animate={{ x }}
        transition={{ duration: reduce ? 0.15 : 1, ease: "easeInOut" }}
      >
        <span
          className={`absolute -top-[3px] right-0 h-[6px] w-[150px] rounded-full ${tone}`}
          style={{ maskImage: "linear-gradient(to right, transparent, black)", transition: "background-color 0.6s" }}
        />
        <span
          className={`pulse-soft absolute -left-[13px] -top-[13px] h-[26px] w-[26px] rounded-full ${tone}`}
          style={{
            boxShadow: `0 0 22px 6px var(${danger ? "--coral" : "--co2"})`,
            transition: "background-color 0.6s, box-shadow 0.6s",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
