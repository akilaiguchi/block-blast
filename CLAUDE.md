@AGENTS.md

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Project Overview

This is a monorepo with two subprojects built around the Block Blast puzzle game:

| Subproject | Directory | Status |
|---|---|---|
| Web game (Next.js + React + TypeScript + Tailwind) | `game/` | Complete and playable |
| macOS screen overlay solver | `solver/` | Specs written, not yet implemented |

Both subprojects share the same logical model of Block Blast. The game's engine functions and type definitions are the canonical source of truth that the solver will also depend on.

---

## Reading Order for Specs

Before working on any part of this project, read in this order:

1. `game/specs/rules.md` — complete game rules (authoritative for both game and solver)
2. `game/specs/shared_types.md` — canonical TypeScript types, color map, scoring formula
3. Then pick the spec for the area you're working in:
   - Game logic → `game/specs/logic.md`
   - Game UI/UX → `game/specs/uiux.md`
   - Shape library → `game/specs/shapes.md`
   - File structure → `game/specs/blueprint.md`
   - Solver concept → `solver/specs/idea.md`
   - Solver implementation plan → `solver/specs/implementation.md`

---

## Architecture

### Game (`game/`)

The game enforces a hard split between pure logic and React UI. Do not cross these boundaries.

```
game/lib/game-engine/   ← Pure functions. No React, no DOM. Solver reuses these.
  grid.ts               — canPlaceBlock, placeBlock, checkAndClearLines, isTerminalState
  shapes.ts             — All 27 polyomino shapes; getRandomBlock()
  scoring.ts            — calculateScore(tilesPlaced, linesCleared, streakCount)

game/store/             ← Zustand store (Logic Engineer owns this)
  useGameStore.ts       — Orchestrates engine functions; holds all game state

game/hooks/             ← React bridge (UI/UX Engineer owns this)
  useGameLogic.ts       — Consumes store; exposes drag state and highlightCells

game/components/game/   ← Purely presentational
  Board.tsx             — 8×8 grid; each cell is a useDroppable
  Cell.tsx              — Three states: normal / highlighted / invalid
  Block.tsx             — useDraggable; stays frozen during drag (DragOverlay moves)
  Hand.tsx              — 3-slot panel with spawn animations
  Overlay.tsx           — Game-over screen (AnimatePresence)

game/types/game.d.ts    ← Shared types — generated from game/specs/shared_types.md
```

### Solver (`solver/`)

Not yet implemented. The plan:

```
Screen capture → Vision model (state extraction) → Move algorithm → Transparent overlay
```

- Reads the live game state from screen pixels
- Runs an algorithm (heuristic search or RL) to find optimal next placements
- Priority 1: game longevity (avoid terminal states)
- Priority 2: maximize combos (simultaneous row + column clears)
- Displays recommended placements as a subtle transparent overlay

The solver's move evaluator will import and reuse `game/lib/game-engine/grid.ts` functions directly. The shared types in `game/types/game.d.ts` are the data contract between both subprojects.

---

## Key Rules (apply to both subprojects)

- Grid is 8×8. Coordinate `(0,0)` is top-left, `(7,7)` is bottom-right.
- Blocks come in sets of 3; a new set generates only after **all 3** are placed.
- No rotation — each orientation is a separate named shape.
- After each placement, check all rows and columns **simultaneously**; clear any that are fully occupied.
- Game over when **no** block in the current hand can legally fit anywhere on the board.
- Scoring: `1pt per tile + linesCleared × 10 × comboMultiplier + streakCount × 5`

## Performance Note

The 8×8 grid can be represented as a 64-bit integer (bitmask) for fast placement validation and line-clear detection via bitwise operations. This is especially relevant for the solver's search algorithm, which may need to evaluate thousands of board states per second.
