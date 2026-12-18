import { HaemoTaxi } from "../components/HaemoTaxi";
import { Chem, Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { S7, SLIDES } from "../slides";

export default function S07Gate({ step }: SlideProps) {
  const data = SLIDES[6];
  if (!data) return null;
  return (
    <SlideFrame data={data}>
      <svg style={box(120, 245, 1680, 520)} viewBox="0 0 1680 520" aria-hidden="true">
        <rect x="20" y="20" width="720" height="480" rx="220" className="fill-o2 stroke-o2" fillOpacity="0.1" strokeOpacity="0.55" strokeWidth="4" />
        <rect x="800" y="130" width="860" height="300" rx="90" className="fill-taxi stroke-taxi" fillOpacity="0.14" strokeOpacity="0.55" strokeWidth="4" />
        <rect x="756" y="60" width="44" height="420" rx="14" className="fill-mist" fillOpacity="0.35" />
        <text x="110" y="76" className="fill-o2 font-heading" fontSize="28" fontWeight="600">{S7.labels.alveolus}</text>
        <text x="778" y="42" textAnchor="middle" className="fill-mist" fontSize="26">{S7.labels.wall}</text>
        <text x="1620" y="116" textAnchor="end" className="fill-taxi font-heading" fontSize="28" fontWeight="600">{S7.labels.capillary}</text>
        {step >= 4 && (
          <>
            <path d="M660 210 H900" className="flow-dash stroke-o2" strokeWidth="6" fill="none" />
            <path d="M900 330 H660" className="flow-dash stroke-co2" strokeWidth="6" fill="none" />
          </>
        )}
      </svg>
      <div style={box(1088, 413)}>
        <HaemoTaxi size={504} seats={[step >= 2 ? "lit" : null, null, null, null]} />
      </div>
      {S7.lines.map((line, i) => (
        <Reveal key={line} show={step >= 4 + i} className="slide-body-sm font-medium text-foreground" style={box(120, 782 + i * 48, 1680)}>
          <Chem>{line}</Chem>
        </Reveal>
      ))}
    </SlideFrame>
  );
}
