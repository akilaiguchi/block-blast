# Block Blast — Game + Solver

A two-part project built around the Block Blast mobile puzzle game:

1. **`game/`** — A full web recreation of Block Blast (Next.js + React + TypeScript + Tailwind)
2. **`solver/`** — A macOS screen overlay that watches a live Block Blast session, computes optimal moves, and projects them back onto the screen as a transparent overlay

The two parts share the same game logic model. The game establishes the canonical rules, types, and shape library. The solver uses that same model to evaluate board states and recommend placements.

---

## Project Structure

```
/block-blast
├── game/               # Playable web game (Next.js)
│   ├── specs/          # Authoritative game rules and agent SOPs
│   ├── app/            # Next.js App Router pages
│   ├── components/     # React UI components
│   ├── lib/            # Pure game engine (grid, shapes, scoring)
│   ├── store/          # Zustand state management
│   ├── hooks/          # React bridge hook
│   └── types/          # Shared TypeScript interfaces
└── solver/             # macOS screen overlay solver
    └── specs/          # Solver concept and technical implementation plan
```

---

## Part 1 — The Web Game

A pixel-faithful recreation of Block Blast playable in the browser.

### Rules (brief)
- 8×8 grid. Blocks come in sets of 3; all 3 must be placed before a new set generates.
- No rotation. Place blocks via drag-and-drop.
- After each placement, any fully-occupied rows **and** columns clear simultaneously.
- Game over when no block in the current hand fits anywhere on the board.
- Score: 1pt per tile placed + `linesCleared × 10 × comboMultiplier` + `streakCount × 5`

### Getting started
```bash
cd game
npm install
npm run dev     # localhost:3000
npm run build   # production build
```

Full rules → `game/specs/rules.md`
TypeScript types and scoring formula → `game/specs/shared_types.md`

---

## Part 2 — The Solver Overlay

A macOS application that runs as a transparent overlay on top of any Block Blast session (mobile emulator, browser, etc.).

### Concept
```
Screen capture → State extraction → Move algorithm → Overlay display
```

1. **Screen capture** — Resizable transparent window positioned over the game. Continuously reads the pixels beneath it.
2. **State extraction** — Vision model identifies the 8×8 grid state and the 3 blocks in the current hand.
3. **Move algorithm** — Given the current state, computes the optimal sequence of placements. Two priorities, in order:
   - Game longevity (avoid terminal states)
   - Maximize combos (simultaneous row + column clears)
4. **Results overlay** — Renders the recommended block placements directly on screen at the exact target positions, subtly enough to not obstruct play.

Full concept → `solver/specs/idea.md`
Technical implementation plan → `solver/specs/implementation.md`

---

## The Connection

The game and solver share a common logical model of Block Blast. The `game/lib/game-engine/` functions — `canPlaceBlock`, `checkAndClearLines`, `isTerminalState` — are the exact primitives the solver's move algorithm needs. The solver's heuristic or reinforcement-learning model operates on the same 8×8 `GridState` and `Block` types defined in `game/specs/shared_types.md`.

> The 8×8 grid can be represented as a 64-bit bitmask for high-performance placement validation and line-clear detection — relevant for the solver's search algorithm running at depth.
