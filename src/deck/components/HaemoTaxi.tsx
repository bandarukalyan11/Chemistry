import { motion } from "framer-motion";

export type Seat = "o2" | "co" | "lit" | null;

/** Haemoglobin as a friendly red taxi with four seats. Drawn on a 560x260 box. */
export function HaemoTaxi({
  seats = [null, null, null, null],
  size = 560,
  stagger = 0,
}: {
  seats?: Seat[];
  size?: number;
  /** Delay between seats when they fill, in seconds. */
  stagger?: number;
}) {
  const xs = [100, 190, 280, 370];
  return (
    <svg width={size} height={(size * 260) / 560} viewBox="0 0 560 260" style={{ overflow: "visible" }} aria-hidden="true">
      <rect x="24" y="36" width="512" height="168" rx="78" className="fill-taxi" style={{ filter: "drop-shadow(0 0 22px var(--taxi))" }} />
      <rect x="24" y="150" width="512" height="18" className="fill-blood-dark" opacity="0.55" />
      <text x="235" y="192" textAnchor="middle" className="fill-foreground font-heading" fontSize="26" fontWeight="700">
        HAEMO
      </text>
      {/* driver face */}
      <g className="blink fx-box">
        <circle cx="462" cy="98" r="11" className="fill-foreground" />
        <circle cx="500" cy="98" r="11" className="fill-foreground" />
        <circle cx="464" cy="99" r="5" className="fill-abyss" />
        <circle cx="502" cy="99" r="5" className="fill-abyss" />
      </g>
      <path d="M462 126 Q481 142 500 126" className="stroke-foreground" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="528" cy="150" r="10" className="fill-sun" />
      {/* wheels */}
      {[130, 420].map((x) => (
        <g key={x}>
          <circle cx={x} cy="208" r="36" className="fill-abyss stroke-steel" strokeWidth="5" />
          <circle cx={x} cy="208" r="12" className="fill-steel" />
        </g>
      ))}
      {/* seats */}
      {xs.map((x, i) => {
        const seat = seats[i] ?? null;
        return (
          <g key={x}>
            <circle
              cx={x}
              cy="95"
              r="38"
              className={seat === "co" ? "fill-blood-dark stroke-abyss" : seat ? "fill-abyss stroke-o2" : "fill-abyss stroke-foreground"}
              strokeWidth={seat ? 6 : 4}
              strokeOpacity={seat ? 1 : 0.5}
              style={{ transition: "fill 0.5s, stroke 0.5s" }}
            />
            {seat === "o2" && (
              <motion.g
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 14, delay: i * stagger }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              >
                <circle cx={x - 13} cy="95" r="15" className="fill-o2" />
                <circle cx={x + 13} cy="95" r="15" className="fill-o2" />
              </motion.g>
            )}
            {seat === "o2" && (
              <motion.circle
                cx={x}
                cy="95"
                className="stroke-o2"
                fill="none"
                strokeWidth="5"
                initial={{ r: 30, opacity: 0 }}
                animate={{ r: [30, 78], opacity: [0.95, 0] }}
                transition={{ duration: 0.7, delay: i * stagger + 0.05 }}
              />
            )}
            {seat === "co" && (
              <g>
                <circle cx={x - 12} cy="95" r="15" className="fill-co" />
                <circle cx={x + 12} cy="95" r="13" className="fill-co" />
                <circle cx={x - 10} cy="93" r="5" className="fill-coral" />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
