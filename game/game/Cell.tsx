"use client";

import { memo } from "react";
import { motion } from "framer-motion";

const COLOR_MAP: Record<number, string> = {
  0: "bg-gray-800",
  1: "bg-blue-500",
  2: "bg-red-500",
  3: "bg-yellow-400",
  4: "bg-green-500",
  5: "bg-purple-500",
  6: "bg-orange-500",
};

interface CellProps {
  value: number;
  isHighlighted?: boolean;
  isInvalid?: boolean;
}

const Cell = memo(function Cell({ value, isHighlighted = false, isInvalid = false }: CellProps) {
  // isInvalid: show red preview for bad placement
  if (isInvalid) {
    return (
      <motion.div
        className="w-full h-full rounded-sm border border-red-400/60 bg-red-500/40 transition-colors duration-150"
        animate={{ opacity: 1 }}
        transition={{ duration: 0.15 }}
      />
    );
  }

  // isHighlighted: show block color at 50% opacity for valid drag preview
  if (isHighlighted) {
    const colorClass = COLOR_MAP[value] ?? "bg-gray-500";
    return (
      <motion.div
        className={`w-full h-full rounded-sm border border-gray-500/40 ${colorClass} opacity-50 transition-colors duration-150`}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 0.15 }}
      />
    );
  }

  // Normal cell
  const colorClass = COLOR_MAP[value] ?? "bg-gray-800";
  const occupied = value > 0;

  return (
    <motion.div
      className={`w-full h-full rounded-sm border border-gray-700/40 ${colorClass} transition-colors duration-150 ${occupied ? "shadow-sm" : ""}`}
      animate={{ opacity: 1, scale: occupied ? 1 : 1 }}
      initial={false}
      transition={{ duration: 0.15 }}
    />
  );
});

export default Cell;
