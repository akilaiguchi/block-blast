"use client";

import { motion, AnimatePresence } from "framer-motion";

interface OverlayProps {
  isGameOver: boolean;
  score: number;
  bestScore: number;
  onRestart: () => void;
}

export default function Overlay({ isGameOver, score, bestScore, onRestart }: OverlayProps) {
  return (
    <AnimatePresence>
      {isGameOver && (
        <motion.div
          key="game-over-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 z-50 flex items-center justify-center rounded-lg"
          style={{ backgroundColor: "rgba(0,0,0,0.75)" }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            className="bg-gray-900 border border-gray-700 rounded-2xl p-8 flex flex-col items-center gap-5 shadow-2xl mx-4"
          >
            <h2 className="text-3xl font-bold text-white tracking-tight">Game Over</h2>

            <div className="flex flex-col items-center gap-1">
              <p className="text-gray-400 text-sm uppercase tracking-widest">Score</p>
              <p className="text-4xl font-bold text-yellow-400">{score.toLocaleString()}</p>
            </div>

            <div className="flex flex-col items-center gap-1">
              <p className="text-gray-400 text-sm uppercase tracking-widest">Best</p>
              <p className="text-2xl font-semibold text-purple-400">{bestScore.toLocaleString()}</p>
            </div>

            <button
              onClick={onRestart}
              className="mt-2 px-8 py-3 rounded-full bg-blue-500 hover:bg-blue-400 active:bg-blue-600 text-white font-bold text-lg transition-colors duration-150 shadow-lg"
            >
              Play Again
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
