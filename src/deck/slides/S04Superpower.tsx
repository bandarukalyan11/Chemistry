import { AnimatePresence, motion } from "framer-motion";

import { Chem, Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { S4, SLIDES } from "../slides";

function Flame({ outer, inner, scale = 1 }: { outer: string; inner: string; scale?: number }) {
  return (
    <g transform={`translate(200 250) scale(${scale})`}>
      <g className="flicker">
        <path d="M0 0 C-58 -40 -44 -110 0 -170 C44 -110 58 -40 0 0 Z" className={outer} />
        <path d="M0 -6 C-26 -30 -20 -70 0 -104 C20 -70 26 -30 0 -6 Z" className={inner} />
      </g>
    </g>
  );
}

const DEMO_LABEL = ["", "Magnesium ribbon", "Carbon", "Iron nail", "Sulfur", "Candle"];

function Demo({ n }: { n: number }) {
  return (
    <svg width="400" height="330" viewBox="0 0 400 330" aria-hidden="true">
      {n === 1 && (
        <>
          <path d="M70 270 L130 210 L170 250 L230 180 L270 230 L330 150" className="stroke-steel" strokeWidth="16" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <motion.circle cx="320" cy="140" className="fill-foreground" initial={{ r: 0, opacity: 0 }} animate={{ r: [0, 190, 70], opacity: [0, 1, 0.75] }} transition={{ duration: 1.1, delay: 0.5 }} style={{ filter: "blur(10px)" }} />
          <circle cx="320" cy="140" r="26" className="pulse-soft fx-box fill-foreground" />
        </>
      )}
      {n === 2 && (
        <>
          <rect x="120" y="250" width="160" height="46" rx="14" className="fill-co" />
          <Flame outer="fill-flame" inner="fill-sun" />
        </>
      )}
      {n === 3 && (
        <g transform="rotate(-18 200 170)">
          {["fill-steel", "fill-rust"].map((cls, i) => (
            <motion.g key={cls} initial={{ opacity: i === 0 ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: 3.2, delay: 0.6 }}>
              <rect x="70" y="150" width="230" height="30" rx="6" className={cls} />
              <path d="M300 150 L350 165 L300 180 Z" className={cls} />
              <rect x="52" y="128" width="22" height="74" rx="6" className={cls} />
            </motion.g>
          ))}
        </g>
      )}
      {n === 4 && (
        <>
          <path d="M130 296 Q140 246 200 250 Q262 246 270 296 Z" className="fill-sun" />
          <Flame outer="fill-o2" inner="fill-sun" />
        </>
      )}
      {n === 5 && (
        <>
          <motion.circle cx="200" cy="120" r="150" className="fill-sun" style={{ filter: "blur(40px)" }} initial={{ opacity: 0.12 }} animate={{ opacity: 0.6 }} transition={{ duration: 2.4, delay: 0.4 }} />
          <rect x="165" y="190" width="70" height="130" rx="10" className="fill-foreground" />
          <line x1="200" y1="190" x2="200" y2="168" className="stroke-abyss" strokeWidth="5" />
          <motion.g initial={{ scale: 0.6 }} animate={{ scale: 1.15 }} transition={{ duration: 2.4, delay: 0.4 }} style={{ transformOrigin: "200px 170px" }}>
            <g transform="translate(0 -80)">
              <Flame outer="fill-flame" inner="fill-sun" scale={0.75} />
            </g>
          </motion.g>
        </>
      )}
    </svg>
  );
}

export default function S04Superpower({ step }: SlideProps) {
  const data = SLIDES[3];
  if (!data) return null;
  const n = Math.min(step, 5);
  return (
    <SlideFrame data={data}>
      <p className="slide-subtitle font-heading font-semibold text-o2" style={box(120, 232)}>
        {S4.heading}
      </p>
      {S4.equations.map((e, i) => (
        <Reveal key={e.eq} show={step >= i + 1} from="wipe" className="glass flex items-center justify-between px-10" style={box(120, 322 + i * 100, 980, 84)}>
          <span className="slide-body-lg font-heading font-semibold text-foreground">
            <Chem>{e.eq}</Chem>
          </span>
          {e.label && <span className="slide-caption text-steel">{e.label}</span>}
        </Reveal>
      ))}
      <Reveal show={step >= 5} className="slide-body-lg font-semibold text-sun" style={box(120, 736, 980)}>
        {S4.punchline}
      </Reveal>
      <div className="glass flex flex-col items-center justify-center" style={box(1180, 360, 620, 500)}>
        <AnimatePresence mode="wait">
          <motion.div
            key={n}
            className="flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {n === 0 ? (
              <span className="slide-hero font-heading font-bold text-o2 opacity-30">
                <Chem>O2</Chem>
              </span>
            ) : (
              <>
                <Demo n={n} />
                <span className="slide-caption mt-2 text-mist">{DEMO_LABEL[n]}</span>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </SlideFrame>
  );
}
