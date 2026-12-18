import { HaemoTaxi } from "../components/HaemoTaxi";
import { CO2Molecule } from "../components/Molecules";
import { Chem, Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { S10, SLIDES } from "../slides";

function LaneArt({ i }: { i: number }) {
  if (i === 0)
    return (
      <svg width="170" height="110" viewBox="0 0 170 110" aria-hidden="true">
        <g className="spin-fast" style={{ transformOrigin: "85px 55px" }}>
          <circle cx="85" cy="55" r="44" className="stroke-sun" strokeWidth="9" fill="none" strokeDasharray="22 14" />
        </g>
        <path d="M62 55 A23 23 0 1 1 85 78 L85 55 Z" className="fill-sun" />
        <circle cx="20" cy="55" r="9" className="pulse-soft fx-box fill-co2" />
        <circle cx="152" cy="55" r="9" className="pulse-soft fx-box fill-foreground" />
      </svg>
    );
  if (i === 1)
    return (
      <div className="relative h-[110px] w-[190px]">
        <div className="absolute left-0 top-6">
          <HaemoTaxi size={190} />
        </div>
        <div className="floaty absolute left-[52px] top-0">
          <CO2Molecule size={80} />
        </div>
      </div>
    );
  return (
    <svg width="190" height="110" viewBox="0 0 190 110" aria-hidden="true">
      {[30, 58, 86].map((y) => (
        <path key={y} d={`M6 ${y} q22 -16 44 0 t44 0 t44 0 t44 0`} className="flow-dash stroke-sun" strokeOpacity="0.7" strokeWidth="5" fill="none" />
      ))}
      <circle cx="95" cy="58" r="13" className="floaty fx-box fill-co2" />
    </svg>
  );
}

export default function S10Return({ step }: SlideProps) {
  const data = SLIDES[9];
  if (!data) return null;
  return (
    <SlideFrame data={data}>
      {S10.lanes.map((lane, i) => (
        <Reveal key={lane.share} show={step >= i + 1} from="wipe" className="glass flex items-center gap-8 px-10" style={box(120, 240 + i * 170, 1160, 150)}>
          <span className="slide-body-lg w-[270px] shrink-0 font-heading font-bold text-co2">{lane.share}</span>
          <span className="slide-body-sm min-w-0 flex-1 text-foreground">
            <Chem>{lane.text}</Chem>
          </span>
          <span className="shrink-0">
            <LaneArt i={i} />
          </span>
        </Reveal>
      ))}
      <Reveal show={step >= 5} className="slide-body font-semibold text-sun" style={box(120, 776, 1160)}>
        <Chem>{S10.haldane}</Chem>
      </Reveal>
      <div className="flex flex-col items-center" style={box(1570, 600, 220)}>
        <svg width="220" height="190" viewBox="0 0 220 190" aria-hidden="true">
          <path d="M110 6 V70 M110 70 L80 96 M110 70 L140 96" className="stroke-mist" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M92 60 C40 60 14 120 20 170 C50 186 92 176 92 150 Z" className="fill-coral" fillOpacity="0.55" />
          <path d="M128 60 C180 60 206 120 200 170 C170 186 128 176 128 150 Z" className="fill-coral" fillOpacity="0.55" />
        </svg>
        <span className="slide-caption mt-1 text-mist">{S10.lungs}</span>
      </div>
    </SlideFrame>
  );
}
