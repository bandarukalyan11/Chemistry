# Roadmap: The Great Exchange

Paused at the owner's request. Done: content file (`src/deck/slides.ts`), step logic and its test,
characters, taxi, speech bubbles, passport card, route map, narrator bar, act cards, particle
background, all 15 transition styles, and a working shell that steps through every slide showing its
title, narrator line, travellers and speech bubbles.

Still to build:
- [ ] The scene for each of the 15 slides (one component per slide in `src/deck/slides/`): equations,
      passport cards, lime-water glass, boarding gate, dissociation curve, cell, return lanes, hijacker,
      doors, medical-use cards, comparison table and quiz, closing card. Slide 1 currently shows only
      title and subtitle.
- [ ] Keys N (speaker notes), G (grid), R (references), H (help), Esc; swipe; fading prev/next buttons.
- [ ] `?slide=N` in the address and the tab title per slide.
- [ ] Check layout at 1920x1080 and 1366x768, and check for console errors.
- [ ] Replace made-up values in `src/deck/config.ts` (class, date, professor) with the real ones.
