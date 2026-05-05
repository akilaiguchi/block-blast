import type { Block, GridState } from '@/types/game';

const GRID_SIZE = 8;

export function createEmptyGrid(): GridState {
  return Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(0));
}

/* 
 * Determines if a block can be placed
 * Goes throught eh 
 * 
 * 
 *
 */
export function canPlaceBlock(grid: GridState, block: Block, row: number, col: number): boolean {
  for (let r = 0; r < block.height; r++) {
    for (let c = 0; c < block.width; c++) {
      if (block.shape[r][c] === 0) continue;
      const gr = row + r;
      const gc = col + c;
      if (gr < 0 || gr >= GRID_SIZE || gc < 0 || gc >= GRID_SIZE) return false;
      if (grid[gr][gc] !== 0) return false;
    }
  }
  return true;
}

export function placeBlock(grid: GridState, block: Block, row: number, col: number): GridState {
  const newGrid: GridState = grid.map(r => [...r]);
  for (let r = 0; r < block.height; r++) {
    for (let c = 0; c < block.width; c++) {
      if (block.shape[r][c] === 0) continue;
      newGrid[row + r][col + c] = block.colorIndex;
    }
  }
  return newGrid;
}

export function checkAndClearLines(grid: GridState): { newGrid: GridState; linesCleared: number } {
  const rowsToClear = new Set<number>();
  const colsToClear = new Set<number>();

  for (let r = 0; r < GRID_SIZE; r++) {
    if (grid[r].every(cell => cell !== 0)) rowsToClear.add(r);
  }
  for (let c = 0; c < GRID_SIZE; c++) {
    if (grid.every(row => row[c] !== 0)) colsToClear.add(c);
  }

  if (rowsToClear.size === 0 && colsToClear.size === 0) {
    return { newGrid: grid.map(r => [...r]), linesCleared: 0 };
  }

  const newGrid: GridState = grid.map((row, r) =>
    row.map((cell, c) => {
      if (rowsToClear.has(r) || colsToClear.has(c)) return 0;
      return cell;
    })
  );

  return { newGrid, linesCleared: rowsToClear.size + colsToClear.size };
}

export function isTerminalState(grid: GridState, hand: (Block | null)[]): boolean {
  const activeBlocks = hand.filter((b): b is Block => b !== null);
  if (activeBlocks.length === 0) return false;

  for (const block of activeBlocks) {
    for (let r = 0; r <= GRID_SIZE - block.height; r++) {
      for (let c = 0; c <= GRID_SIZE - block.width; c++) {
        if (canPlaceBlock(grid, block, r, c)) return false;
      }
    }
  }
  return true;
}
