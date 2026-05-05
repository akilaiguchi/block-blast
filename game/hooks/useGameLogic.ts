"use client";

import { useState, useCallback } from "react";
import { useGameStore } from "@/store/useGameStore";
import { canPlaceBlock } from "@/lib/game-engine/grid";
import type { Block } from "@/types/game";

export interface HighlightCell {
  row: number;
  col: number;
  colorIndex: number;
  isValid: boolean;
}

export interface DragState {
  blockIndex: number | null;
  hoverRow: number | null;
  hoverCol: number | null;
}

export function useGameLogic() {
  const grid = useGameStore((s) => s.grid);
  const hand = useGameStore((s) => s.hand);
  const score = useGameStore((s) => s.score);
  const bestScore = useGameStore((s) => s.bestScore);
  const comboCount = useGameStore((s) => s.comboCount);
  const streakCount = useGameStore((s) => s.streakCount);
  const isGameOver = useGameStore((s) => s.isGameOver);
  const initGame = useGameStore((s) => s.initGame);
  const storePlaceBlock = useGameStore((s) => s.placeBlock);

  const [dragState, setDragState] = useState<DragState>({
    blockIndex: null,
    hoverRow: null,
    hoverCol: null,
  });

  const canPlace = useCallback(
    (blockIndex: number, row: number, col: number): boolean => {
      const block: Block | null = hand[blockIndex] ?? null;
      if (!block) return false;
      return canPlaceBlock(grid, block, row, col);
    },
    [grid, hand]
  );

  const setDrag = useCallback(
    (blockIndex: number | null, hoverRow: number | null, hoverCol: number | null) => {
      setDragState({ blockIndex, hoverRow, hoverCol });
    },
    []
  );

  const placeBlock = useCallback(
    (blockIndex: number, row: number, col: number) => {
      storePlaceBlock(blockIndex, row, col);
    },
    [storePlaceBlock]
  );

  // Compute highlight cells for board preview
  const highlightCells: HighlightCell[] = (() => {
    const { blockIndex, hoverRow, hoverCol } = dragState;
    if (blockIndex === null || hoverRow === null || hoverCol === null) return [];
    const block = hand[blockIndex];
    if (!block) return [];

    const isValid = canPlaceBlock(grid, block, hoverRow, hoverCol);
    const cells: HighlightCell[] = [];

    for (let r = 0; r < block.height; r++) {
      for (let c = 0; c < block.width; c++) {
        if (block.shape[r][c] === 0) continue;
        cells.push({
          row: hoverRow + r,
          col: hoverCol + c,
          colorIndex: block.colorIndex,
          isValid,
        });
      }
    }
    return cells;
  })();

  return {
    grid,
    hand,
    score,
    bestScore,
    comboCount,
    streakCount,
    isGameOver,
    initGame,
    placeBlock,
    dragState,
    setDrag,
    canPlace,
    highlightCells,
  };
}
