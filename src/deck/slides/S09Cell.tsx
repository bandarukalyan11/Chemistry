import { motion, useReducedMotion } from "framer-motion";

import { H2OMolecule, O2Molecule } from "../components/Molecules";
import { Chem, Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { S9, SLIDES } from "../slides";

export default function S09Cell({ step }: SlideProps) {
  const data = SLIDES[8];
  const reduce = useReducedMotion();
  if (!data) return null;
  const zoomed = step >= 2;
  const t = { duration: reduce ? 0.15 : 1, ease: "easeInOut" as const };
  return (
    <SlideFrame data={data}>
      {/* whole cell */}
      <motion.svg
        style={{ ...box(120, 230, 1160, 560), transformOrigin: "66% 57%" }}
        viewBox="0 0 1160 560"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={zoomed ? { opacity: 0, scale: 3.4 } : { opacity: step >= 1 ? 1 : 0, scale: 1 }}
        transition={t}
        aria-hidden="true"
      >
        <ellipse cx="580" cy="290" rx="540" ry="250" className="fill-o2 stroke-o2" fillOpacity="0.08" strokeOpacity="0.6" strokeWidth="6" />
        <circle cx="330" cy="270" r="96" className="fill-navy-2 stroke-steel" strokeWidth="4" />
        <ellipse cx="760" cy="320" rx="150" ry="70" className="fill-flame stroke-flame" fillOpacity="0.25" strokeWidth="5" />
        <path d="M640 320 q20 -50 40 0 t40 0 t40 0 t40 0 t40 0 t40 0" className="stroke-flame" strokeWidth="5" fill="none" />
        <text x="110" y="120" className="fill-o2 font-heading" fontSize="30" fontWeight="600">{S9.cell}</text>
        <text x="760" y="226" textAnchor="middle" className="fill-flame font-heading" fontSize="28" fontWeight="600">{S9.mito}</text>
      </motion.svg>
      {/* inside the mitochondrion */}
      <motion.svg
        style={box(240, 300, 920, 460)}
        viewBox="0 0 920 460"
        initial={{ opacity: 0, scale: 0.35 }}
        animate={zoomed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.35 }}
        transition={t}
        aria-hidden="true"
      >
        <ellipse cx="460" cy="230" rx="450" ry="220" className="fill-flame stroke-flame" fillOpacity="0.14" strokeWidth="7" />
        <path d="M90 230 q35 -150 70 0 t70 0 t70 0 t70 0 t70 0 t70 0 t70 0 t70 0 t70 0 t70 0" className="stroke-flame" strokeOpacity="0.45" strokeWidth="7" fill="none" />
        <text x="150" y="92" className="fill-flame font-heading" fontSize="30" fontWeight="600">{S9.mito}</text>
      </motion.svg>

      {/* Blue arrives, then becomes water */}
      <motion.div
        style={box(476, 481)}
        initial="out"
        animate={step >= 3 ? "in" : "out"}
        variants={{
          out: { x: -520, opacity: 0, transition: { duration: 0.2 } },
          in: { x: 0, opacity: [0, 1, 1, 0], transition: { duration: reduce ? 0.3 : 1.7, times: [0, 0.15, 0.7, 1] } },
        }}
      >
        <O2Molecule size={168} face />
      </motion.div>
      {[
        [470, 460],
        [580, 530],
      ].map(([x, y], i) => (
        <Reveal key={i} show={step >= 3} from="zoom" delay={1.3 + i * 0.15} style={box(x ?? 0, y ?? 0)}>
          <H2OMolecule />
        </Reveal>
      ))}

      {/* Krebs cycle */}
      <Reveal show={step >= 4} from="zoom" style={box(800, 460, 200, 200)}>
        <svg viewBox="0 0 200 200" className="spin-slow" aria-hidden="true">
          <circle cx="100" cy="100" r="88" className="stroke-co2" strokeWidth="10" fill="none" strokeDasharray="60 22" strokeLinecap="round" />
        </svg>
        <span className="slide-chrome absolute inset-0 flex items-center justify-center whitespace-normal text-center font-semibold text-co2">
          Krebs
          <br />
          cycle
        </span>
      </Reveal>

      <Reveal show={step >= 3} from="right" className="glass slide-body-sm px-8 py-6 text-foreground" style={box(1290, 460, 510)}>
        <Chem>{S9.water}</Chem>
      </Reveal>
      <Reveal show={step >= 5} className="flex items-center justify-center gap-8" style={box(120, 798, 1680)}>
        <span className="glass slide-body-lg px-10 py-4 font-heading font-semibold text-foreground">
          <Chem>{S9.equation}</Chem>
        </span>
        <svg width="120" height="64" viewBox="0 0 120 64" aria-hidden="true">
          <rect x="3" y="6" width="98" height="52" rx="10" className="stroke-foreground" strokeWidth="5" fill="none" />
          <rect x="104" y="22" width="12" height="20" rx="4" className="fill-foreground" />
          <motion.rect x="11" y="14" height="36" rx="5" className="fill-ok" initial={{ width: 6 }} animate={{ width: step >= 5 ? 82 : 6 }} transition={{ duration: reduce ? 0.2 : 2, delay: 0.5 }} />
        </svg>
      </Reveal>
    </SlideFrame>
  );
}
