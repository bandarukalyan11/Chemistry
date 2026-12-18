import { motion, useReducedMotion } from "framer-motion";

import { Reveal, type SlideProps } from "../components/kit";
import { DECK_SUBTITLE, DECK_TITLE, DECK_TOPIC } from "../slides";

export default function S01Title({ step }: SlideProps) {
  const reduce = useReducedMotion();
  const show = step >= 1;
  return (
    <div className="slide-content">
      <h2 className="slide-hero absolute inset-x-0 text-center font-heading font-bold text-foreground" style={{ top: 410 }} aria-label={DECK_TITLE}>
        {DECK_TITLE.split("").map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block whitespace-pre"
            initial={{ opacity: 0, y: 26 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
            transition={{ duration: reduce ? 0.1 : 0.4, delay: show && !reduce ? i * 0.05 : 0 }}
            aria-hidden="true"
          >
            {ch}
          </motion.span>
        ))}
      </h2>
      <Reveal show={step >= 2} className="absolute inset-x-0 flex flex-col items-center" style={{ top: 572 }}>
        <p className="slide-subtitle font-heading font-semibold text-co2">{DECK_SUBTITLE}</p>
        <p className="slide-body mt-5 text-mist">{DECK_TOPIC}</p>
      </Reveal>
    </div>
  );
}
