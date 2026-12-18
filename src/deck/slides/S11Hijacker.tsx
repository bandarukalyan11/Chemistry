import { Chem, Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { S11, SLIDES } from "../slides";

export default function S11Hijacker({ step }: SlideProps) {
  const data = SLIDES[10];
  if (!data) return null;
  return (
    <SlideFrame data={data}>
      <Reveal show={step >= 1} from="right" className="glass flex items-center justify-center px-10" style={box(120, 250, 820, 150)}>
        <p className="slide-body-lg text-center font-heading font-semibold text-coral">
          <Chem>{S11.badge}</Chem>
        </p>
      </Reveal>

      <Reveal show={step >= 2} from="zoom" className="glass flex flex-col items-center justify-center" style={box(1000, 250, 800, 300)}>
        <span className="slide-caption text-steel">Pulse oximeter reads</span>
        <span className="slide-hero font-heading font-bold text-ok">{S11.oximeter}</span>
        <span className="slide-caption mt-2 text-mist">and the monitor says everything is fine</span>
      </Reveal>

      <Reveal show={step >= 3} from="up" className="glass flex items-center px-10" style={box(120, 460, 820, 190)}>
        <p className="slide-body text-foreground">
          <Chem>{S11.warning}</Chem>
        </p>
      </Reveal>

      <Reveal show={step >= 4} from="up" className="glass flex items-center px-10" style={box(1000, 590, 800, 190)}>
        <p className="slide-body font-semibold text-o2">
          <Chem>{S11.treatment}</Chem>
        </p>
      </Reveal>

      <Reveal show={step >= 5} className="slide-body-lg font-semibold text-sun" style={box(120, 815, 1680)}>
        Carbon monoxide is colourless, odourless and tasteless. You cannot smell it.
      </Reveal>
    </SlideFrame>
  );
}
