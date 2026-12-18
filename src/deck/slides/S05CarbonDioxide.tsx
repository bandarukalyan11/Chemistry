import { PassportCard } from "../components/PassportCard";
import { Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { S5, SLIDES } from "../slides";

export default function S05CarbonDioxide({ step }: SlideProps) {
  const data = SLIDES[4];
  if (!data) return null;
  return (
    <SlideFrame data={data}>
      <div style={box(820, 240, 980, 640)}>
        <PassportCard header={S5.header} stamp={S5.stamp} lines={S5.lines} step={step} tone="co2" flipIn />
      </div>
      {/* dry-ice fog */}
      <Reveal show={step >= 6} from="fade" duration={1.6} className="pointer-events-none overflow-hidden" style={box(0, 670, 1920, 230)}>
        <div className="fog-drift absolute inset-0">
          {[-80, 260, 640, 1010, 1380, 1700].map((x, i) => (
            <div
              key={x}
              className="absolute rounded-full bg-mist"
              style={{ left: x, top: 70 + (i % 2) * 40, width: 520, height: 150, opacity: 0.3, filter: "blur(38px)" }}
            />
          ))}
        </div>
      </Reveal>
    </SlideFrame>
  );
}
