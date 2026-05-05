"use client";

import { useEffect } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from "@dnd-kit/core";
import { motion, AnimatePresence } from "framer-motion";
import Board from "@/components/game/Board";
import Hand from "@/components/game/Hand";
import Overlay from "@/components/game/Overlay";
import { useGameLogic } from "@/hooks/useGameLogic";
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

const CELL_SIZE_PX = 34;

function DragPreviewBlock({ block }: { block: BlockType }) {
  const colorClass = COLOR_MAP[block.colorIndex] ?? "bg-gray-500";
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${block.width}, ${CELL_SIZE_PX}px)`,
        gridTemplateRows: `repeat(${block.height}, ${CELL_SIZE_PX}px)`,
        gap: "2px",
        opacity: 0.9,
      }}
    >
      {block.shape.map((row, r) =>
        row.map((cell, c) => (
          <div
            key={`${r}-${c}`}
            className={`rounded-sm ${cell === 1 ? colorClass + " shadow-md" : "bg-transparent"}`}
          />
        ))
      )}
    </div>
  );
}

export default function GamePage() {
  const {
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
  } = useGameLogic();

  useEffect(() => {
    initGame();
  }, [initGame]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 4 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 100, tolerance: 5 },
    })
  );

  function handleDragStart(event: DragStartEvent) {
    const blockIndex = event.active.data.current?.blockIndex as number | undefined;
    if (blockIndex !== undefined) {
      setDrag(blockIndex, null, null);
    }
  }

  // Center the block's bounding box on the hovered cell rather than anchoring top-left.
  // This keeps the shadow aligned with the DragOverlay, which naturally centers on the grab point.
  function anchorToCenter(block: BlockType | null, row: number, col: number) {
    if (!block) return { row, col };
    return {
      row: row - Math.floor(block.height / 2),
      col: col - Math.floor(block.width / 2),
    };
  }

  function handleDragOver(event: DragOverEvent) {
    const blockIndex = event.active.data.current?.blockIndex as number | undefined;
    if (blockIndex === undefined) return;

    if (event.over && event.over.id) {
      const parts = (event.over.id as string).split("-");
      if (parts.length === 3 && parts[0] === "cell") {
        const rawRow = parseInt(parts[1], 10);
        const rawCol = parseInt(parts[2], 10);
        const { row, col } = anchorToCenter(hand[blockIndex] ?? null, rawRow, rawCol);
        setDrag(blockIndex, row, col);
      }
    } else {
      setDrag(blockIndex, null, null);
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const blockIndex = event.active.data.current?.blockIndex as number | undefined;

    if (blockIndex !== undefined && event.over) {
      const parts = (event.over.id as string).split("-");
      if (parts.length === 3 && parts[0] === "cell") {
        const rawRow = parseInt(parts[1], 10);
        const rawCol = parseInt(parts[2], 10);
        const { row, col } = anchorToCenter(hand[blockIndex] ?? null, rawRow, rawCol);
        if (canPlace(blockIndex, row, col)) {
          placeBlock(blockIndex, row, col);
        }
      }
    }

    setDrag(null, null, null);
  }

  const draggingBlock =
    dragState.blockIndex !== null ? hand[dragState.blockIndex] : null;

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-4 py-6 gap-4">
        {/* Score display */}
        <div className="flex items-center gap-6 w-full max-w-sm">
          <div className="flex-1 bg-gray-800 rounded-xl px-4 py-3 text-center">
            <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Score</p>
            <p className="text-2xl font-bold text-white">{score.toLocaleString()}</p>
          </div>
          <div className="flex-1 bg-gray-800 rounded-xl px-4 py-3 text-center">
            <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Best</p>
            <p className="text-2xl font-bold text-purple-400">{bestScore.toLocaleString()}</p>
          </div>
        </div>

        {/* Combo / streak popups */}
        <div className="h-8 flex items-center justify-center gap-4">
          <AnimatePresence>
            {comboCount > 1 && (
              <motion.span
                key={`combo-${score}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="text-yellow-400 font-bold text-lg"
              >
                Combo x{comboCount}!
              </motion.span>
            )}
            {streakCount > 1 && (
              <motion.span
                key={`streak-${score}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="text-orange-400 font-bold text-lg"
              >
                Streak {streakCount}!
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Board */}
        <div className="relative w-full flex justify-center">
          <div className="relative" style={{ maxWidth: "min(90vw, 480px)", width: "100%" }}>
            <Board grid={grid} highlightCells={highlightCells} />
            <Overlay
              isGameOver={isGameOver}
              score={score}
              bestScore={bestScore}
              onRestart={initGame}
            />
          </div>
        </div>

        {/* Hand */}
        <div className="w-full" style={{ maxWidth: "min(90vw, 480px)" }}>
          <Hand hand={hand} />
        </div>
      </div>

      {/* Drag overlay - full size block shown while dragging */}
      <DragOverlay dropAnimation={null}>
        {draggingBlock ? <DragPreviewBlock block={draggingBlock} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
