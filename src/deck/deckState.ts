import { ACT_BY_FIRST_SLIDE, SLIDES } from "./slides";

export interface DeckState {
  /** Index of the slide on screen; -1 before the opening act card has finished. */
  slide: number;
  step: number;
  /** 1 = arrived going forward, -1 = going back, 0 = jumped. */
  dir: 1 | -1 | 0;
  /** Act title card currently playing, and the slide it leads into. */
  card: { act: number; target: number } | null;
  fromCard: boolean;
  /** Increases on every slide change. */
  tick: number;
}

export type DeckAction =
  | { type: "next" }
  | { type: "prev" }
  | { type: "cardDone" }
  | { type: "goto"; slide: number };

const stepsOf = (i: number) => SLIDES[i]?.steps ?? 0;

export function initialDeckState(startSlide?: number): DeckState {
  if (startSlide !== undefined && startSlide > 0 && startSlide < SLIDES.length) {
    return { slide: startSlide, step: 0, dir: 0, card: null, fromCard: false, tick: 0 };
  }
  return { slide: -1, step: 0, dir: 1, card: { act: 1, target: 0 }, fromCard: false, tick: 0 };
}

function finishCard(s: DeckState): DeckState {
  if (!s.card) return s;
  return { slide: s.card.target, step: 0, dir: 1, card: null, fromCard: true, tick: s.tick + 1 };
}

export function deckReducer(s: DeckState, a: DeckAction): DeckState {
  switch (a.type) {
    case "cardDone":
      return finishCard(s);
    case "next": {
      if (s.card) return finishCard(s);
      if (s.step < stepsOf(s.slide)) return { ...s, step: s.step + 1 };
      const target = s.slide + 1;
      if (target >= SLIDES.length) return s;
      const act = ACT_BY_FIRST_SLIDE[target];
      if (act !== undefined) return { ...s, card: { act, target } };
      return { slide: target, step: 0, dir: 1, card: null, fromCard: false, tick: s.tick + 1 };
    }
    case "prev": {
      if (s.card) return s.slide < 0 ? s : { ...s, card: null };
      if (s.step > 0) return { ...s, step: s.step - 1 };
      if (s.slide <= 0) return s;
      const target = s.slide - 1;
      return {
        slide: target,
        step: stepsOf(target),
        dir: -1,
        card: null,
        fromCard: false,
        tick: s.tick + 1,
      };
    }
    case "goto": {
      if (a.slide < 0 || a.slide >= SLIDES.length) return s;
      return { slide: a.slide, step: 0, dir: 0, card: null, fromCard: false, tick: s.tick + 1 };
    }
  }
}
