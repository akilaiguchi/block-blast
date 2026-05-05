"use client";

import { memo } from "react";
import { useDroppable } from "@dnd-kit/core";
import Cell from "./Cell";
import type { GridState } from "@/types/game";
import type { HighlightCell } from "@/hooks/useGameLogic";

interface BoardProps {
  grid: GridState;
  highlightCells?: HighlightCell[];
}

// Each cell gets its own droppable wrapper
function DroppableCell({
  row,
  col,
  value,
  isHighlighted,
  isInvalid,
}: {
  row: number;
  col: number;
  value: number;
  isHighlighted: boolean;
  isInvalid: boolean;
}) {
  const { setNodeRef } = useDroppable({
    id: `cell-${row}-${col}`,
    data: { row, col },
  });

  return (
    <div ref={setNodeRef} className="w-full h-full">
      <Cell
        value={isHighlighted ? value : (value > 0 ? value : 0)}
        isHighlighted={isHighlighted && !isInvalid}
        isInvalid={isInvalid}
      />
    </div>
  );
}

const Board = memo(function Board({ grid, highlightCells = [] }: BoardProps) {
  // Build a quick lookup for highlight cells
  const highlightMap = new Map<string, HighlightCell>();
  for (const cell of highlightCells) {
    highlightMap.set(`${cell.row}-${cell.col}`, cell);
  }

  return (
    <div
      className="w-full aspect-square bg-gray-900 rounded-lg p-1.5 shadow-2xl"
      style={{ maxWidth: "min(90vw, 480px)" }}
    >
      <div
        className="grid h-full w-full gap-0.5"
        style={{ gridTemplateColumns: "repeat(8, 1fr)", gridTemplateRows: "repeat(8, 1fr)" }}
      >
        {grid.map((row, r) =>
          row.map((cellValue, c) => {
            const key = `${r}-${c}`;
            const highlight = highlightMap.get(key);
            const isHighlighted = !!highlight;
            const isInvalid = isHighlighted && !highlight!.isValid;
            const displayValue = isHighlighted
              ? highlight!.colorIndex
              : cellValue;

            return (
              <DroppableCell
                key={key}
                row={r}
                col={c}
                value={displayValue}
                isHighlighted={isHighlighted && highlight!.isValid}
                isInvalid={isInvalid}
              />
            );
          })
        )}
      </div>
    </div>
  );
});

export default Board;
