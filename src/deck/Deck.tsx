import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import { useCallback, useEffect, useReducer, useState, type ComponentType } from "react";

import { ActTitleCard } from "./components/ActTitleCard";
import { Actors } from "./components/Actors";
import { AmbientBackground } from "./components/AmbientBackground";
import { RouteMap } from "./components/RouteMap";
import { SpeechBubble } from "./components/SpeechBubble";
import { SlideFrame, type SlideProps } from "./components/kit";
import { slideVariants, TransitionFx, type TransitionCustom } from "./components/transitions";
import { deckReducer, initialDeckState } from "./deckState";
import S01Title from "./slides/S01Title";
import S02Breath from "./slides/S02Breath";
import S03Oxygen from "./slides/S03Oxygen";
import S04Superpower from "./slides/S04Superpower";
import S05CarbonDioxide from "./slides/S05CarbonDioxide";
import S06AcidicOxide from "./slides/S06AcidicOxide";
import S07Gate from "./slides/S07Gate";
import S08Taxi from "./slides/S08Taxi";
import S09Cell from "./slides/S09Cell";
import S10Return from "./slides/S10Return";
import S11Hijacker from "./slides/S11Hijacker";
import S12Balance from "./slides/S12Balance";
import S13Rescue from "./slides/S13Rescue";
import S14SecondCareer from "./slides/S14SecondCareer";
import S15Exhale from "./slides/S15Exhale";
import { DECK_TITLE, SLIDES } from "./slides";

const SLIDE_COMPONENTS: (ComponentType<SlideProps> | undefined)[] = [
  S01Title,
  S02Breath,
  S03Oxygen,
  S04Superpower,
  S05CarbonDioxide,
  S06AcidicOxide,
  S07Gate,
  S08Taxi,
  S09Cell,
  S10Return,
  S11Hijacker,
  S12Balance,
  S13Rescue,
  S14SecondCareer,
  S15Exhale,
];

function useStageScale() {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return scale;
}

export default function Deck() {
  const [state, dispatch] = useReducer(deckReducer, undefined, () => initialDeckState());
  const [showGrid, setShowGrid] = useState(false);
  const scale = useStageScale();
  const { slide, step, card } = state;
  const data = SLIDES[slide];
  const SlideComponent = slide >= 0 ? SLIDE_COMPONENTS[slide] : undefined;

  const next = useCallback(() => dispatch({ type: "next" }), []);
  const prev = useCallback(() => dispatch({ type: "prev" }), []);
  const gotoSlide = useCallback((i: number) => {
    dispatch({ type: "goto", slide: i });
    setShowGrid(false);
  }, []);
  const nextSlide = useCallback(() => {
    if (slide < 0) return;
    dispatch({ type: "goto", slide: Math.min(SLIDES.length - 1, slide + 1) });
  }, [slide]);
  const prevSlide = useCallback(() => {
    if (slide <= 0) return;
    dispatch({ type: "goto", slide: slide - 1 });
  }, [slide]);
  // Open on ?slide=N when the address asks for it.
  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get("slide"));
    if (Number.isInteger(n) && n >= 1 && n <= SLIDES.length) {
      dispatch({ type: "goto", slide: n - 1 });
    }
  }, []);

  useEffect(() => {
    document.title = data
      ? `${slide + 1}/${SLIDES.length} · ${data.title} — ${DECK_TITLE}`
      : DECK_TITLE;
  }, [slide, data]);

  useEffect(() => {
    if (!card) return;
    const t = window.setTimeout(() => dispatch({ type: "cardDone" }), 2500);
    return () => window.clearTimeout(t);
  }, [card]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (card) {
        e.preventDefault();
        dispatch({ type: "cardDone" });
        return;
      }
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        prevSlide();
      } else if (e.key.toLowerCase() === "f") {
        if (document.fullscreenElement) void document.exitFullscreen();
        else void document.documentElement.requestFullscreen().catch(() => undefined);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, next, prev, nextSlide, prevSlide]);

  const touch = { x: 0, y: 0 };
  const onTouchStart = (e: React.TouchEvent) => {
    touch.x = e.changedTouches[0]?.clientX ?? 0;
    touch.y = e.changedTouches[0]?.clientY ?? 0;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (card) return;
    const dx = (e.changedTouches[0]?.clientX ?? 0) - touch.x;
    const dy = (e.changedTouches[0]?.clientY ?? 0) - touch.y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) next();
    else prev();
  };

  const custom: TransitionCustom = {
    type: state.dir === 0 || !data ? "fade" : data.transition,
    sign: state.dir === -1 ? -1 : 1,
    delay: state.fromCard ? 0.35 : 0,
  };
  const act = card ? card.act : (data?.act ?? 1);

  return (
    <div
      className="fixed inset-0 select-none overflow-hidden bg-background"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("[data-deck-nav]")) return;
        next();
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <AmbientBackground act={act} converge={slide === 14 ? state.tick : 0} />
      <div className="slide-wrapper" style={{ transform: `scale(${scale})`, perspective: 2400 }}>
        <AnimatePresence custom={custom} initial={false}>
          {data && (
            <motion.div
              key={slide}
              className="absolute inset-0 z-10"
              custom={custom}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {SlideComponent ? (
                <SlideComponent step={step} />
              ) : (
                <SlideFrame data={data}>{null}</SlideFrame>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <Actors slide={slide} step={step} />

        <AnimatePresence>
          {data?.bubbles
            .filter((b) => b.step === step && !card)
            .map((b) => <SpeechBubble key={`${slide}-${b.step}`} bubble={b} />)}
        </AnimatePresence>

        {data && (
          <div className="absolute inset-0 z-20">
            <div className="absolute left-0 top-0 h-[6px] w-full bg-glass">
              <div
                className="h-full bg-co2 transition-[width] duration-500"
                style={{ width: `${((slide + step / Math.max(1, data.steps)) / SLIDES.length) * 100}%` }}
              />
            </div>
            <div className="slide-chrome absolute right-[120px] top-[1022px] font-medium text-mist" data-testid="counter">
              {slide + 1}
            </div>
            {data.routePos !== null && (
              <RouteMap pos={data.routePos} visible={slide !== 1 || step >= 4} danger={data.act === 3} />
            )}


            {/* All slides button */}
            <button
              type="button"
              data-deck-nav
              title="All slides"
              aria-label="All slides"
              onClick={(e) => {
                e.stopPropagation();
                setShowGrid(true);
              }}
              className="glass absolute flex h-[44px] cursor-pointer items-center gap-1 px-2 text-[16px] font-medium text-foreground opacity-80 transition hover:opacity-100"
              style={{ left: 20, top: 40, borderRadius: 14 }}
            >
              <LayoutGrid size={20} />
              <span>Slides</span>
            </button>

            {/* On-screen navigation controls */}
            <div
              data-deck-nav
              className="absolute flex items-center gap-3"
              style={{ right: 120, top: 40 }}
            >
              {[
                { label: "Prev", icon: ChevronLeft, onClick: prev, title: "Previous step (←)" },
                { label: "Next", icon: ChevronRight, onClick: next, title: "Next step (→ / Space)" },
              ].map(({ label, icon: Icon, onClick, title }) => (
                <button
                  key={title}
                  type="button"
                  title={title}
                  aria-label={title}
                  onClick={(e) => {
                    e.stopPropagation();
                    onClick();
                  }}
                  className="glass slide-chrome flex h-[44px] cursor-pointer items-center gap-1 px-3 font-medium text-foreground opacity-80 transition hover:opacity-100"
                  style={{ borderRadius: 14 }}
                >
                  <Icon size={24} />
                  {label && <span>{label}</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        <div key={state.tick} className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {state.tick > 0 && state.dir !== 0 && <TransitionFx custom={custom} />}
        </div>

        <AnimatePresence>{card && <ActTitleCard key={card.act} act={card.act} />}</AnimatePresence>

        {showGrid && (
          <div
            data-deck-nav
            className="absolute inset-0 z-50 flex flex-col bg-abyss/95 px-[120px] py-[70px] text-foreground"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-8 flex items-center justify-between">
              <h2 className="slide-title font-heading font-bold">All slides</h2>
              <button
                type="button"
                onClick={() => setShowGrid(false)}
                className="glass slide-body cursor-pointer px-6 py-2"
              >
                Close
              </button>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-5 overflow-hidden">
              {SLIDES.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => gotoSlide(i)}
                  className={`glass flex cursor-pointer flex-col items-start justify-center gap-2 px-7 py-4 text-left transition ${
                    i === slide ? "border-co2 bg-co2/15" : ""
                  }`}
                >
                  <span className="slide-chrome text-steel">Slide {i + 1}</span>
                  <span className="slide-body font-heading font-semibold">{s.title}</span>
                  <span className="slide-caption text-steel">{s.steps} steps</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
