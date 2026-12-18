import { describe, expect, it } from "vitest";

import { deckReducer, initialDeckState } from "@/deck/deckState";
import { SLIDES } from "@/deck/slides";

const totalSteps = SLIDES.reduce((n, s) => n + s.steps, 0);
const last = SLIDES.length - 1;

function walkToEnd() {
  let s = initialDeckState();
  let presses = 0;
  while (!(s.slide === last && s.step === (SLIDES[last]?.steps ?? 0)) && presses < 1000) {
    s = deckReducer(s, { type: "next" });
    presses++;
  }
  return { s, presses };
}

describe("deck step logic", () => {
  it("has 15 slides", () => {
    expect(SLIDES).toHaveLength(15);
  });

  it("reaches the last step of the last slide going forward, never getting stuck", () => {
    const { s, presses } = walkToEnd();
    expect(s.slide).toBe(last);
    // every step, every slide change, one press to skip each of the 4 act cards
    expect(presses).toBe(totalSteps + last + 4);
    expect(deckReducer(s, { type: "next" })).toBe(s);
  });

  it("walks all the way back, landing on the final state of each previous slide", () => {
    let { s } = walkToEnd();
    let presses = 0;
    while (!(s.slide === 0 && s.step === 0) && presses < 1000) {
      const before = s;
      s = deckReducer(s, { type: "prev" });
      if (s.slide !== before.slide) expect(s.step).toBe(SLIDES[s.slide]?.steps);
      expect(s.card).toBeNull();
      presses++;
    }
    expect(presses).toBe(totalSteps + last);
    expect(deckReducer(s, { type: "prev" })).toBe(s);
  });

  it("plays an act card before slides 1, 7, 11 and 13 only", () => {
    let s = initialDeckState();
    const cards: number[] = [];
    for (let i = 0; i < 1000; i++) {
      if (s.card && cards.at(-1) !== s.card.target + 1) cards.push(s.card.target + 1);
      const n = deckReducer(s, { type: "next" });
      if (n === s) break;
      s = n;
    }
    expect(cards).toEqual([1, 7, 11, 13]);
  });
});
