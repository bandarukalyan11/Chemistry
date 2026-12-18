import { motion, useReducedMotion } from "framer-motion";

import { HaemoTaxi } from "../components/HaemoTaxi";
import { Chem, Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { S8, SLIDES } from "../slides";

// Sigmoid (S-shaped) saturation curve; the shifted copy has the same shape moved right.
function curve(p50: number) {
  const pts: [number, number][] = [];
  for (let p = 0; p <= 100; p += 2) {
    const sat = (100 * p ** 2.7) / (p ** 2.7 + p50 ** 2.7);
    pts.push([90 + p * 7.7, 460 - sat * 4.2]);
  }
  return pts;
}
const toPath = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
const NORMAL = curve(26.6);
const SHIFTED = curve(36);

export default function S08Taxi({ step }: SlideProps) {
  const data = SLIDES[7];
  const reduce = useReducedMotion();
  if (!data) return null;
  const drawn = step >= 2;
  const dur = reduce ? 0.1 : 1.8;
  const seat = step >= 1 ? "o2" : null;
  return (
    <SlideFrame data={data}>
      <div style={box(150, 410)}>
        <HaemoTaxi seats={[seat, seat, seat, seat]} stagger={0.4} />
      </div>
      <p className="slide-body-sm text-mist" style={box(120, 692, 720)}>
        <Chem>{S8.caption}</Chem>
      </p>
      <div className="flex gap-6" style={box(120, 788, 720)}>
        {S8.stats.map((s, i) => (
          <Reveal key={s.label} show={step >= 3} from="zoom" delay={i * 0.2} className="glass flex flex-1 flex-col px-7 py-3">
            <span className="slide-body-lg font-heading font-bold text-o2">{s.value}</span>
            <span className="slide-caption text-mist">{s.label}</span>
          </Reveal>
        ))}
      </div>

      <svg style={box(900, 230, 900, 540)} viewBox="0 0 900 540" aria-hidden="true">
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1="90" x2="860" y1={460 - v * 4.2} y2={460 - v * 4.2} className="stroke-glass-border" strokeWidth="2" />
            <text x="76" y={468 - v * 4.2} textAnchor="end" className="fill-steel" fontSize="24">{v}</text>
          </g>
        ))}
        {[0, 20, 40, 60, 80, 100].map((v) => (
          <text key={v} x={90 + v * 7.7} y="494" textAnchor="middle" className="fill-steel" fontSize="24">{v}</text>
        ))}
        <path d="M90 30 V460 H870" className="stroke-mist" strokeWidth="4" fill="none" />
        <text x="480" y="532" textAnchor="middle" className="fill-mist" fontSize="26"><tspan>PO</tspan><tspan baselineShift="sub" fontSize="18">2</tspan><tspan> (mmHg)</tspan></text>
        <text transform="translate(26 250) rotate(-90)" textAnchor="middle" className="fill-mist" fontSize="26">{S8.yAxis}</text>
        <motion.path
          d={toPath(NORMAL)}
          className="stroke-o2"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: drawn ? 1 : 0, opacity: drawn ? (step >= 4 ? 0.35 : 1) : 0 }}
          transition={{ pathLength: { duration: dur, ease: "linear" }, opacity: { duration: 0.3 } }}
        />
        <motion.path
          d={toPath(SHIFTED)}
          className="stroke-coral"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: step >= 4 ? 1 : 0, opacity: step >= 4 ? 1 : 0 }}
          transition={{ pathLength: { duration: reduce ? 0.1 : 1.2 }, opacity: { duration: 0.2 } }}
        />
        {drawn && step < 4 && (
          <motion.circle
            r="13"
            className="fill-foreground"
            style={{ filter: "drop-shadow(0 0 10px var(--o2))" }}
            initial={{ cx: NORMAL[0]?.[0] ?? 0, cy: NORMAL[0]?.[1] ?? 0 }}
            animate={{ cx: NORMAL.map((p) => p[0]), cy: NORMAL.map((p) => p[1]) }}
            transition={{ duration: dur, ease: "linear" }}
          />
        )}
        {step >= 4 && <path d="M420 300 H500 M484 286 L502 300 L484 314" className="stroke-coral" strokeWidth="6" fill="none" strokeLinecap="round" />}
      </svg>
      <Reveal show={step >= 4} className="slide-caption font-medium text-coral" style={box(900, 782, 900)}>
        <Chem>{S8.bohr}</Chem>
      </Reveal>
    </SlideFrame>
  );
}
