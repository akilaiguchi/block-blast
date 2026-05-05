/**
 * 0 = empty cell
 * > 0 = occupied (the number corresponds to a color index or block ID)
 */
export type CellValue = number;

export type GridState = CellValue[][];

export interface Block {
  id: string;
  shape: number[][];
  colorIndex: number;
  width: number;
  height: number;
}

export interface GameState {
  grid: GridState;
  hand: (Block | null)[];
  score: number;
  bestScore: number;
  comboCount: number;
  streakCount: number;
  isGameOver: boolean;
}
