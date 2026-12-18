import { PassportCard } from "../components/PassportCard";
import { SlideFrame, box, type SlideProps } from "../components/kit";
import { S3, SLIDES } from "../slides";

export default function S03Oxygen({ step }: SlideProps) {
  const data = SLIDES[2];
  if (!data) return null;
  return (
    <SlideFrame data={data}>
      <div style={box(820, 240, 980, 640)}>
        <PassportCard header={S3.header} stamp={S3.stamp} lines={S3.lines} step={step} tone="o2" />
      </div>
    </SlideFrame>
  );
}
