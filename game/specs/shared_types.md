# Shared Types: The Common Language

Both agents must work from this file. The Logic Engineer implements these as `types/game.d.ts`. The UI/UX Engineer imports from that file — never redefines types locally.

```typescript
/**
 * 0 = empty cell
 * > 0 = occupied (the number corresponds to a color index or block ID)
 */
export type CellValue = number; 

export type GridState = CellValue[][]; // Standard 8x8 matrix

export interface Block {
  id: string;
  shape: number[][];   // Matrix representation, e.g., [[1, 1], [1, 1]]
  colorIndex: number;  // Used to map to a specific tailwind color class
  width: number;
  height: number;
}

export interface GameState {
  grid: GridState;
  hand: (Block | null)[]; // The 3 slots for blocks at the bottom
  score: number;
  bestScore: number;
  comboCount: number;     // Number of lines cleared in one placement
  streakCount: number;    // Number of consecutive placements resulting in a clear
  isGameOver: boolean;
}
```

---

## Color Index Map

The `colorIndex` on a `Block` maps to a Tailwind background class. Both agents use this exact mapping — no deviation.

| colorIndex | Tailwind Class | Color |
|---|---|---|
| 1 | `bg-blue-500` | Blue |
| 2 | `bg-red-500` | Red |
| 3 | `bg-yellow-400` | Yellow |
| 4 | `bg-green-500` | Green |
| 5 | `bg-purple-500` | Purple |
| 6 | `bg-orange-500` | Orange |

- `colorIndex: 0` is reserved for empty cells (rendered as `bg-gray-800` or equivalent dark background).
- When generating a new `Block`, assign a random `colorIndex` from 1–6.
- A helper map for the UI/UX Engineer: `const COLOR_MAP: Record<number, string> = { 1: 'bg-blue-500', 2: 'bg-red-500', ... }`

---

## Scoring Formula (Canonical)

The Logic Engineer must implement scoring exactly as follows:

```
placementPoints = number of tiles in the placed block (1 per tile)

lineClearPoints = linesCleared * 10

// Multi-line bonus: each additional line beyond the first doubles the clear value
comboMultiplier = linesCleared > 1 ? linesCleared : 1
lineClearPoints = linesCleared * 10 * comboMultiplier

// Streak bonus: add 5 points per active streak level on top of the clear
streakBonus = streakCount > 0 ? streakCount * 5 : 0

totalRoundScore = placementPoints + lineClearPoints + streakBonus
```

- `streakCount` increments by 1 each consecutive placement that results in at least 1 line cleared.
- `streakCount` resets to 0 on any placement that clears nothing.
- `comboCount` is reset to 0 after each placement (it only reflects the current placement's line count).
