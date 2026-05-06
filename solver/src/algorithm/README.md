# Algorithm Layer

Responsible for finding the best sequence of placements given a `GameState`. This is the core of the solver.

## Inputs

```python
GameState = {
    "grid": list[list[int]],      # 8×8
    "hand": list[dict | None],    # up to 3 blocks
}
```

## Outputs

```python
list[Placement]  # ordered by recommended sequence
# Placement = {"block": dict, "row": int, "col": int}
```

## Game Engine Port

The TypeScript functions from `game/lib/game-engine/grid.ts` are ported to `src/algorithm/engine.py`. Port them exactly — no logic changes:

| Function | Signature (Python) |
|---|---|
| `can_place_block` | `(grid, block, row, col) -> bool` |
| `place_block` | `(grid, block, row, col) -> GridState` |
| `check_and_clear_lines` | `(grid) -> (GridState, int)` — returns new grid + lines cleared |
| `is_terminal_state` | `(grid, hand) -> bool` |

### Bitmask Representation

For the inner search loop, represent the 8×8 grid as a Python `int` (64-bit bitmask). Row `r`, column `c` maps to bit `r * 8 + c`. A full row `r` is `0xFF << (r * 8)`; a full column `c` is `0x0101010101010101 << c`. Bitwise operations make placement checks and line-clear detection ~10× faster than nested list iteration.

## Algorithm Approaches

### Heuristic Beam Search (implement first)

1. Enumerate all legal `(block, row, col)` triples for each block in hand using `can_place_block`
2. For each candidate first placement, simulate it with `place_block` + `check_and_clear_lines`
3. Score the resulting board state (see heuristics below)
4. Keep the top-K boards (beam width K=50 is a reasonable start)
5. Repeat for the second and third block
6. Return the placement sequence from the highest-scoring terminal state

**Scoring heuristics (weighted sum):**
- `+linesCleared * 10 * max(linesCleared, 1)` — reward combos heavily
- `-isTerminalState(grid, remainingHand) * 1e9` — hard penalty for dead ends
- `-holePenalty` — number of empty cells with a filled cell above them
- `-heightVariance` — variance of column heights (prefer flat boards)

### Reinforcement Learning (future)

Train a PPO agent using `stable-baselines3` against a `gymnasium.Env` that wraps the game engine. The env's `step()` method calls `place_block` + `check_and_clear_lines`; the reward signal is the scoring formula from `game/lib/game-engine/scoring.ts`. At inference time, the trained policy replaces the heuristic scorer — everything else in the pipeline stays the same.

```python
# future: gymnasium env skeleton
class BlockBlastEnv(gymnasium.Env):
    def step(self, action):  # action = (block_idx, row, col)
        ...
    def reset(self): ...
    def render(self): ...
```

## Non-responsibilities

- Does not render results — that is the overlay layer's job
- Does not capture or interpret the screen — receives structured `GameState` from the vision layer
