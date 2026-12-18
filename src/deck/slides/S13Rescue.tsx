import { Chem, Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { S13, SLIDES } from "../slides";

export default function S13Rescue({ step }: SlideProps) {
  const data = SLIDES[12];
  if (!data) return null;
  return (
    <SlideFrame data={data}>
      {S13.items.map((item, i) => (
        <Reveal
          key={item.title}
          show={step >= i + 1}
          from="up"
          delay={i * 0.05}
          className="glass flex flex-col gap-2 px-9 py-6"
          style={box(120 + (i % 2) * 860, 245 + Math.floor(i / 2) * 260, 820, 230)}
        >
          <span className="slide-body-lg font-heading font-bold text-o2">
            <Chem>{item.title}</Chem>
          </span>
          <span className="slide-body-sm text-foreground">
            <Chem>{item.text}</Chem>
          </span>
        </Reveal>
      ))}
      <Reveal show={step >= 5} className="flex justify-center" style={box(120, 790, 1680)}>
        <span className="pulse-soft rounded-full border-2 border-sun px-12 py-5 text-center font-heading text-[38px] font-bold text-sun">
          {S13.ribbon}
        </span>
      </Reveal>
    </SlideFrame>
  );
}
