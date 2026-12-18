import { motion } from "framer-motion";

import { Chem, Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { S6, SLIDES } from "../slides";

export default function S06AcidicOxide({ step }: SlideProps) {
  const data = SLIDES[5];
  if (!data) return null;
  const milky = step === 2;
  const bubbling = step === 2 || step >= 5;
  return (
    <SlideFrame data={data}>
      <p className="slide-subtitle font-heading font-semibold text-co2" style={box(120, 232)}>
        <Chem>{S6.heading}</Chem>
      </p>
      {S6.equations.map((eq, i) => (
        <Reveal key={eq} show={step >= i + 1} from="wipe" className="glass flex items-center px-10" style={box(120, 322 + i * 100, 900, 84)}>
          <span className="slide-body font-heading font-semibold text-foreground">
            <Chem>{eq}</Chem>
          </span>
        </Reveal>
      ))}
      <Reveal show={step >= 5} style={box(120, 740, 900)}>
        <div className="pulse-soft slide-body-sm rounded-full border-2 border-sun px-9 py-4 text-center font-semibold text-sun">{S6.demo}</div>
      </Reveal>

      <svg style={box(1080, 370, 720, 500)} viewBox="0 0 720 500" aria-hidden="true">
        {/* pH meter */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: step >= 1 ? 1 : 0 }}>
          <defs>
            <linearGradient id="ph-scale" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--o2)" />
              <stop offset="0.5" stopColor="var(--ok)" />
              <stop offset="1" stopColor="var(--coral)" />
            </linearGradient>
          </defs>
          <rect x="80" y="60" width="44" height="340" rx="22" fill="url(#ph-scale)" />
          <text x="102" y="42" textAnchor="middle" className="fill-foreground font-heading" fontSize="30" fontWeight="700">pH</text>
          <text x="102" y="440" textAnchor="middle" className="fill-coral" fontSize="26">acid</text>
          <motion.path d="M140 0 L176 -16 L176 16 Z" className="fill-foreground" initial={{ y: 200 }} animate={{ y: step >= 1 ? 330 : 200 }} transition={{ duration: 1.4, delay: 0.5, ease: "easeInOut" }} />
        </motion.g>
        {/* glass of lime water */}
        <motion.path d="M352 150 L374 404 L566 404 L588 150 Z" className="fill-foreground" initial={{ opacity: 0.1 }} animate={{ opacity: milky ? 0.85 : 0.14 }} transition={{ duration: 1.4, delay: 0.3 }} />
        <path d="M330 70 L362 420 L578 420 L610 70" className="stroke-foreground" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {bubbling &&
          [400, 440, 480, 520, 460, 500].map((x, i) => (
            <circle key={i} cx={x} cy={392} r={7 + (i % 3) * 3} className={`rise fx-box ${milky ? "fill-steel" : "fill-foreground"}`} style={{ animationDelay: `${i * 0.35}s` }} />
          ))}
        {/* straw */}
        <motion.g initial={{ opacity: 0, y: -60 }} animate={step >= 5 ? { opacity: 1, y: 0 } : { opacity: 0, y: -60 }} transition={{ duration: 0.6 }}>
          <line x1="640" y1="10" x2="492" y2="380" className="stroke-sun" strokeWidth="16" strokeLinecap="round" />
        </motion.g>
        <text x="470" y="474" textAnchor="middle" className="fill-mist" fontSize="26">{S6.glassLabel}</text>
      </svg>
    </SlideFrame>
  );
}
