# Block Blast: Comprehensive Game Rules & Mechanics

This document outlines the complete ruleset and logic for recreating **Block Blast**. This is intended as a technical reference for game developers to ensure accuracy in gameplay loops, scoring, and state management.

---

## 1. The Game Board (Grid)
- **Dimensions:** The standard grid is **8x8 squares** (64 cells total).
- **Coordinate System:** (0,0) at the top-left, (7,7) at the bottom-right.
- **State:** Each cell is either `Empty` or `Occupied`.
- **Occupied Cells:** Store a color/asset ID (though color usually doesn't affect clearing logic, only aesthetics).

---

## 2. Block Generation (The "Hand")
- **Set Size:** Blocks are generated in **sets of three**.
- **Refill Logic:** The player must place all three blocks in the current set before a new set of three is generated.
- **Shape Variety:** Shapes are derived from polyominoes, including:
    - **Singletons:** 1x1 square.
    - **Lines:** 1x2, 1x3, 1x4, 1x5 (both horizontal and vertical).
    - **Squares:** 2x2, 3x3.
    - **L-Shapes:** 2x2, 3x3 variants.
    - **T-Shapes, J/L Shapes, S/Z Shapes.**
- **Randomization:** Shapes are picked randomly, but many implementations use a "difficulty curve" or "bag system" to ensure the player doesn't get impossible combinations too early.

---

## 3. Block Placement Rules
- **Drag and Drop:** The player selects a block from the hand and drags it onto the grid.
- **Validity Check:** - A block can only be placed if **all** its constituent tiles align with `Empty` cells on the grid.
    - Blocks cannot overlap existing occupied cells.
    - Blocks cannot be placed partially off the board.
- **Shadow/Preview:** While dragging, a "shadow" should appear on the grid showing where the block will land if released.
- **Commit:** Once released on a valid spot, the cells change from `Empty` to `Occupied`.

---

## 4. Clearing Mechanics (Rows & Columns)
- **Trigger:** Clearing logic checks the board **immediately after** a block is placed.
- **Row Clear:** If all 8 cells in a horizontal row are `Occupied`, that row is cleared.
- **Column Clear:** If all 8 cells in a vertical column are `Occupied`, that column is cleared.
- **Simultaneous Clears:** If a single block placement completes multiple rows and/or columns at the same time (e.g., a cross shape or a corner), all affected rows and columns are cleared simultaneously.
- **Result:** Cleared cells return to the `Empty` state.

---

## 5. Scoring System
Scoring is calculated based on three primary factors:

### A. Placement Score
- Points are awarded for simply placing a block.
- **Formula:** 1 point per tile in the block (e.g., a 3x3 square = 9 points).

### B. Line Clear Score
- Points awarded for clearing lines.
- **Standard:** 10 points per line cleared.
- **Multi-Line Bonus:** If multiple lines (e.g., 3 lines) are cleared with one block, the score increases exponentially or via a multiplier (e.g., `LinesCleared * 10 * Multiplier`).

### C. Combo & Streak System
- **Combo:** Clearing more than one line with a *single* block placement.
- **Streak:** Clearing lines on *consecutive* block placements.
- **Visual Feedback:** A "Combo!" or "Streak!" notification should appear, and the point values should increase significantly as the streak continues.

---

## 6. Game Over Conditions
- **The "Fit" Check:** After every placement and subsequent clear, the game checks the remaining blocks in the "Hand."
- **Terminal State:** If **none** of the available blocks in the current hand can fit anywhere on the board (based on the validity check in Section 3), the game ends.
- **Partial Hand:** If the player has 3 blocks and 2 can fit but 1 cannot, the game does **not** end until the player is left with only blocks that cannot fit.

---

## 7. UI/UX Logic Requirements
- **Rotation:** Traditional Block Blast **does not** allow block rotation. This is a core part of the challenge.
- **Drag-to-Scale:** Blocks in the "Hand" area are usually rendered smaller (e.g., 50% scale) and scale up to 100% (matching grid size) once the user starts dragging them.
- **Animations:**
    - **Clear Animation:** Blocks should "shatter" or fade out when a line is completed.
    - **Shake:** A slight screen shake for multi-line clears.
    - **Game Over:** Grey out the board and highlight the pieces that could not fit.

---

## 8. Technical Implementation Tips
- **Bitmasking (Optional):** For high performance, the 8x8 grid can be represented as a 64-bit integer, making line-clear checks and placement validity checks extremely fast using bitwise AND/OR operations.
- **Recursive Fit Check:** Every time the board state changes, run a loop through all empty cells to see if `CurrentBlock.Shape` fits. If `CanFit == false` for all pieces in hand, trigger Game Over.