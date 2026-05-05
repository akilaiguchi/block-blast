"use client";

import { memo } from "react";
import { useDraggable } from "@dnd-kit/core";
import type { Block as BlockType } from "@/types/game";

const COLOR_MAP: Record<number, string> = {
  0: "bg-gray-800",
  1: "bg-blue-500",
  2: "bg-red-500",
  3: "bg-yellow-400",
  4: "bg-green-500",
  5: "bg-purple-500",
  6: "bg-orange-500",
};

const CELL_SIZE_PX = 34; // pixels per cell at full scale (matches board cell size)

interface BlockProps {
  block: BlockType | null;
  blockIndex: number;
  onDragStart?: (blockIndex: number) => void;
}

const Block = memo(function Block({ block, blockIndex, onDragStart }: BlockProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `block-${blockIndex}`,
    data: { blockIndex },
    disabled: block === null,
  });

  const style = {
    opacity: isDragging ? 0.2 : 1,
    touchAction: "none" as const,
  };

  if (!block) {
    // Empty slot placeholder
    return (
      <div className="flex items-center justify-center w-24 h-24 opacity-20">
        <div className="w-8 h-8 rounded bg-gray-600" />
      </div>
    );
  }

  const colorClass = COLOR_MAP[block.colorIndex] ?? "bg-gray-500";

  // Scale down in hand: 0.65 of full size
  const scaleFactor = 0.65;
  const scaledCellSize = CELL_SIZE_PX * scaleFactor;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${block.width}, ${scaledCellSize}px)`,
          gridTemplateRows: `repeat(${block.height}, ${scaledCellSize}px)`,
          gap: "2px",
        }}
      >
        {block.shape.map((row, r) =>
          row.map((cell, c) => (
            <div
              key={`${r}-${c}`}
              className={`rounded-sm ${cell === 1 ? colorClass + " shadow-sm" : "bg-transparent"}`}
            />
          ))
        )}
      </div>
    </div>
  );
});

export default Block;
