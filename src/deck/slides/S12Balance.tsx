import { Chem, Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { S12, SLIDES } from "../slides";

export default function S12Balance({ step }: SlideProps) {
  const data = SLIDES[11];
  if (!data) return null;
  return (
    <SlideFrame data={data}>
      {S12.doors.map((door, i) => (
        <Reveal
          key={door.title}
          show={step >= i + 1}
          from="up"
          delay={i * 0.05}
          className="glass flex flex-col gap-2 px-9 py-6"
          style={box(120 + (i % 2) * 860, 245 + Math.floor(i / 2) * 265, 820, 235)}
        >
          <span className="slide-body-lg font-heading font-bold text-co2">
            <Chem>{door.title}</Chem>
          </span>
          <span className="slide-body-sm text-foreground">
            <Chem>{door.text}</Chem>
          </span>
        </Reveal>
      ))}
      <Reveal show={step >= 5} className="glass flex items-center gap-10 px-10" style={box(120, 790, 1680, 120)}>
        <span className="slide-body font-heading font-semibold text-sun">{S12.normalLabel}</span>
        {S12.normals.map((n) => (
          <span key={n} className="slide-body text-foreground">
            <Chem>{n}</Chem>
          </span>
        ))}
      </Reveal>
    </SlideFrame>
  );
}
