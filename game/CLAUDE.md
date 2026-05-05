@../AGENTS.md

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Project:
1. A web-based recreation of the Block Blast mobile game (Next.js + React + TypeScript + Tailwind)

Read `../game/specs/rules.md` before touching any game logic. Read `../game/specs/shared_types.md` for the canonical TypeScript types, color index map, and scoring formula.

## Commands

```bash
npm run dev       # Start dev server at localhost:3000
npm run build     # Production build
npm run lint      # ESLint
npm test          # Run tests
```

## Architecture

The codebase separates **pure game logic** from **React UI**:

- **`lib/game-engine/`** — Framework-agnostic logic. `grid.ts` handles line-clear detection; `shapes.ts` defines all polyomino shapes (see `../game/specs/shapes.md`); `scoring.ts` handles combo/streak calculation. No React dependencies. Solver algorithm lives here.
- **`store/useGameStore.ts`** — Zustand store. Owned by the Logic Engineer. Orchestrates the game engine functions and holds all game state.
- **`hooks/useGameLogic.ts`** — React bridge. Owned by the UI/UX Engineer. Consumes the Zustand store and exposes actions to components.
- **`components/game/`** — Purely presentational. `Board.tsx` renders the 8x8 grid, `Hand.tsx` renders the 3-piece set, `Block.tsx` is the draggable piece.
- **`types/game.d.ts`** — Shared TypeScript interfaces (generated from `../game/specs/shared_types.md`).

## Key Game Logic Rules

- Grid is 8×8. Coordinate `(0,0)` is top-left.
- Blocks come in sets of 3; a new set generates only after all 3 are placed.
- No rotation — block orientation is fixed.
- After each placement, check all rows and columns simultaneously; clear any that are fully occupied.
- Game over when no block in the current hand can legally fit anywhere on the board.
- Scoring: 1pt per tile placed + `linesCleared * 10 * comboMultiplier` + `streakCount * 5` streak bonus.

## Performance Note

The 8×8 grid can be represented as a 64-bit integer (bitmask) for fast placement validation and line-clear checks via bitwise operations — relevant for the solver algorithm.
