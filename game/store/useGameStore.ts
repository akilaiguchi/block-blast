import { create } from 'zustand';
import type { GameState, Block } from '@/types/game';
import { createEmptyGrid, canPlaceBlock, placeBlock, checkAndClearLines, isTerminalState } from '@/lib/game-engine/grid';
import { getRandomBlock } from '@/lib/game-engine/shapes';
import { calculateScore } from '@/lib/game-engine/scoring';

function countTiles(block: Block): number {
  return block.shape.flat().filter(v => v !== 0).length;
}

function generateHand(): (Block | null)[] {
  return [getRandomBlock(), getRandomBlock(), getRandomBlock()];
}

interface GameStore extends GameState {
  initGame: () => void;
  placeBlock: (blockIndex: number, row: number, col: number) => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  grid: createEmptyGrid(),
  hand: [null, null, null],
  score: 0,
  bestScore: 0,
  comboCount: 0,
  streakCount: 0,
  isGameOver: false,

  initGame: () => {
    set({
      grid: createEmptyGrid(),
      hand: generateHand(),
      score: 0,
      comboCount: 0,
      streakCount: 0,
      isGameOver: false,
    });
  },

  placeBlock: (blockIndex, row, col) => {
    const { grid, hand, score, bestScore, streakCount } = get();
    const block = hand[blockIndex];
    if (!block) return;
    if (!canPlaceBlock(grid, block, row, col)) return;

    const placedGrid = placeBlock(grid, block, row, col);
    const { newGrid, linesCleared } = checkAndClearLines(placedGrid);

    const tilesPlaced = countTiles(block);
    const newStreakCount = linesCleared > 0 ? streakCount + 1 : 0;
    const roundScore = calculateScore(tilesPlaced, linesCleared, newStreakCount);
    const newScore = score + roundScore;

    const newHand: (Block | null)[] = [...hand];
    newHand[blockIndex] = null;

    const allPlaced = newHand.every(b => b === null);
    const nextHand = allPlaced ? generateHand() : newHand;

    const gameOver = isTerminalState(newGrid, nextHand);

    set({
      grid: newGrid,
      hand: nextHand,
      score: newScore,
      bestScore: Math.max(newScore, bestScore),
      comboCount: linesCleared,
      streakCount: newStreakCount,
      isGameOver: gameOver,
    });
  },
}));
