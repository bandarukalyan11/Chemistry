import { Chem, Reveal, SlideFrame, box, type SlideProps } from "../components/kit";
import { STUDENT_NAME } from "../config";
import { S15, SLIDES } from "../slides";

export default function S15Exhale({ step }: SlideProps) {
  const data = SLIDES[14];
  if (!data) return null;
  const ended = step >= 11;
  return (
    <SlideFrame data={data}>
      {!ended && (
        <>
          <Reveal show={step >= 1} from="up" className="glass flex items-center px-8" style={box(120, 205, 1680, 70)}>
            <span className="slide-body-sm w-[380px] shrink-0 font-heading font-semibold text-steel">Compare</span>
            <span className="slide-body-sm w-[650px] shrink-0 text-center font-heading font-bold text-o2">{S15.columns[0]}</span>
            <span className="slide-body-sm w-[570px] shrink-0 text-center font-heading font-bold text-co2">{S15.columns[1]}</span>
          </Reveal>
          {S15.rows.map((row, i) => (
            <Reveal
              key={row.label}
              show={step >= i + 1}
              from="up"
              className="glass flex items-center px-8"
              style={box(120, 285 + i * 92, 1680, 82)}
            >
              <span className="slide-body-sm w-[380px] shrink-0 font-heading font-semibold text-foreground">
                {row.label}
              </span>
              <span className="slide-body-sm w-[650px] shrink-0 text-center text-mist">
                <Chem>{row.o2}</Chem>
              </span>
              <span className="slide-body-sm w-[570px] shrink-0 text-center text-mist">
                <Chem>{row.co2}</Chem>
              </span>
            </Reveal>
          ))}

          {S15.quiz.map((q, i) => (
            <Reveal
              key={q.q}
              show={step >= 5 + i * 2}
              from="up"
              className="glass flex flex-col gap-1 px-7 py-4"
              style={box(120 + i * 570, 670, 540, 250)}
            >
              <span className="slide-caption text-steel">Q{i + 1}</span>
              <span className="slide-body-sm font-semibold text-foreground">{q.q}</span>
              <Reveal show={step >= 6 + i * 2} className="slide-body-sm font-semibold text-co2">
                <Chem>{q.a}</Chem>
              </Reveal>
            </Reveal>
          ))}
        </>
      )}

      {ended && (
        <div className="flex flex-col items-center text-center" style={box(0, 230, 1920)}>
          <h2 className="slide-subtitle font-heading font-semibold text-co2">{S15.closing}</h2>
          <p className="slide-hero mt-10 font-heading font-bold text-foreground">{S15.end}</p>
          <p className="slide-subtitle mt-8 font-heading font-semibold text-o2">{S15.thanks}</p>
          <p className="slide-body mt-6 text-mist">
            {STUDENT_NAME}
          </p>
        </div>
      )}
    </SlideFrame>
  );
}
