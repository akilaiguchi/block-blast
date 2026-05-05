"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import Block from "./Block";
import type { Block as BlockType } from "@/types/game";

interface HandProps {
  hand: (BlockType | null)[];
  onDragStart?: (blockIndex: number) => void;
}

const Hand = memo(function Hand({ hand, onDragStart }: HandProps) {
  return (
    <div className="w-full flex items-center justify-around bg-gray-800/80 rounded-xl px-4 py-4 shadow-lg">
      {hand.map((block, i) => (
        <motion.div
          key={block?.id ?? `empty-${i}`}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, delay: i * 0.05 }}
          className="flex items-center justify-center"
          style={{ minWidth: 80, minHeight: 80 }}
        >
          <Block block={block} blockIndex={i} onDragStart={onDragStart} />
        </motion.div>
      ))}
    </div>
  );
});

export default Hand;
