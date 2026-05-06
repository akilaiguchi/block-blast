# Block Blast Solver

A macOS screen overlay that watches a live Block Blast game, computes the best next placements, and renders them as a transparent overlay directly on top of the game.

## Goals

1. **Game longevity** — avoid terminal states (no legal moves remaining)
2. **Combo maximization** — prefer placements that clear multiple rows/columns simultaneously

## How It Works

```
Screen capture → Vision (state extraction) → Algorithm (move search) → Overlay (render)
```

Each stage is a distinct layer with a clean input/output contract. See `src/` subdirectories for details.

## Architecture

```
solver/
  src/
    capture/     ← Grabs pixel region covering the game window
    vision/      ← Parses pixels into structured GameState
    algorithm/   ← Finds optimal placements given GameState
    overlay/     ← Renders placement suggestions as a transparent window
  specs/
    idea.md            ← High-level concept
    implementation.md  ← Technical notes and open questions
```

## Runtime: Python

Python was chosen for full ML/RL compatibility. The entire solver — screen capture, vision, algorithm, and overlay — runs in a single Python process.

Key libraries:

- **Screen capture:** `mss`
- **Vision (API):** `anthropic` SDK (Claude Vision) or `httpx` for raw calls
- **Vision (local CV, optional):** `Pillow`, `OpenCV`
- **Algorithm (heuristic):** `numpy` (bitmask ops via `uint64`)
- **Algorithm (RL, future):** `torch`, `stable-baselines3`, `gymnasium`
- **Overlay:** `PyQt6` (transparent frameless window) or `pyobjc` (native Cocoa bindings)

## Game Engine

The canonical game logic lives in `game/lib/game-engine/` (TypeScript). The Python solver ports these functions verbatim into `src/algorithm/engine.py`:

| TS function | Responsibility |
|-------------|----------------|
| `canPlaceBlock` | Check if a block fits at `(row, col)` |
| `placeBlock` | Apply placement, return new grid |
| `checkAndClearLines` | Clear full rows/cols, return count |
| `isTerminalState` | Detect when no block in hand can be placed |

The 8×8 grid is represented as a Python `int` (64-bit bitmask) in the algorithm's inner loop for fast bitwise placement checks and line-clear detection.

## Data Contract

The TypeScript types in `game/types/game.d.ts` define the data model. The Python equivalents:

```python
CellValue = int                          # 0 = empty, 1–6 = color
GridState = list[list[CellValue]]        # 8×8
Block = {"shape": list[tuple[int,int]], "color": CellValue}
GameState = {"grid": GridState, "hand": list[Block | None]}

# Algorithm output
Placement = {"block": Block, "row": int, "col": int}
```
