import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/** Typewriter caption at the bottom of every slide. */
export function NarratorBar({
  text,
  startDelay,
  instant,
  resetKey,
}: {
  text: string;
  startDelay: number;
  instant: boolean;
  resetKey: number;
}) {
  const reduce = useReducedMotion();
  const skip = instant || reduce === true;
  const [count, setCount] = useState(skip ? text.length : 0);

  useEffect(() => {
    if (skip) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let interval: number | undefined;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            window.clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, 34);
    }, startDelay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [text, startDelay, skip, resetKey]);

  const typing = count < text.length;
  return (
    <div className="glass absolute flex items-center gap-7 px-10" style={{ left: 120, top: 902, width: 1680, height: 112 }}>
      <span className="slide-kicker shrink-0 font-heading font-semibold text-co2">Narrator</span>
      <p className="slide-body-sm relative text-foreground" aria-label={text} data-testid="narrator">
        <span className="invisible" aria-hidden="true">
          {text}
        </span>
        <span className="absolute inset-0" aria-hidden="true">
          {text.slice(0, count)}
          {typing && <span className="pulse-soft ml-1 inline-block h-[30px] w-[3px] translate-y-1 bg-co2" />}
        </span>
      </p>
    </div>
  );
}
