import { Chem, Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { S14, SLIDES } from "../slides";

export default function S14SecondCareer({ step }: SlideProps) {
  const data = SLIDES[13];
  if (!data) return null;
  return (
    <SlideFrame data={data}>
      {S14.items.map((item, i) => (
        <Reveal
          key={item.title}
          show={step >= i + 1}
          from="up"
          delay={i * 0.05}
          className="glass flex flex-col gap-3 px-10 py-8"
          style={box(120 + (i % 2) * 860, 245 + Math.floor(i / 2) * 280, 820, 250)}
        >
          <span className="slide-body-lg font-heading font-bold text-co2">
            <Chem>{item.title}</Chem>
          </span>
          <span className="slide-body text-foreground">
            <Chem>{item.text}</Chem>
          </span>
        </Reveal>
      ))}
    </SlideFrame>
  );
}
