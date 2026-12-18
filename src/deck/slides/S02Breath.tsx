import { Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { S2, SLIDES } from "../slides";

/** The looping "breathing lung" circle, reused on the closing slide. */
export function BreathCircle({ size = 340, className = "breathe" }: { size?: number; className?: string }) {
  return (
    <div className={className} style={{ width: size, height: size }}>
      <div
        className="h-full w-full rounded-full border-[5px] border-foreground/60"
        style={{
          background: "radial-gradient(circle at 35% 30%, color-mix(in oklab, var(--o2) 75%, transparent), color-mix(in oklab, var(--co2) 45%, transparent) 70%)",
          boxShadow: "0 0 70px 10px color-mix(in oklab, var(--o2) 45%, transparent)",
        }}
      />
    </div>
  );
}

export default function S02Breath({ step }: SlideProps) {
  const data = SLIDES[1];
  if (!data) return null;
  return (
    <SlideFrame data={data}>
      <Reveal show from="zoom" style={box(760, 280)}>
        <BreathCircle />
      </Reveal>
      <Reveal show={step >= 1} className="slide-subtitle text-center font-heading font-semibold text-foreground" style={box(0, 680, 1920)}>
        {S2.question}
      </Reveal>
      <Reveal show={step >= 4} className="slide-body-lg text-center font-medium text-co2" style={box(0, 766, 1920)}>
        {S2.follow}
      </Reveal>
    </SlideFrame>
  );
}
