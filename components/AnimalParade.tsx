"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * AnimalParade: Drag animals in order by size for Chapter 3.2
 */
export interface AnimalParadeProps {
  onSolve: () => void;
  puzzleId: string;
}

const animals = [
  { id: "a1", name: "Elephant", emoji: "🐘", size: 5 },
  { id: "a2", name: "Horse", emoji: "🐴", size: 4 },
  { id: "a3", name: "Dog", emoji: "🐕", size: 3 },
  { id: "a4", name: "Cat", emoji: "🐱", size: 2 },
  { id: "a5", name: "Mouse", emoji: "🐭", size: 1 },
] as const;

export function AnimalParade({ onSolve, puzzleId }: AnimalParadeProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [order, setOrder] = useState<string[]>(["a1", "a3", "a5", "a2", "a4"]);
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const correctOrder = ["a5", "a4", "a3", "a2", "a1"];
  const isCorrect = order.join(",") === correctOrder.join(",");

  const handleSwap = (id: string) => {
    if (isSolved) return;
    setOrder((prev) => {
      const idx = prev.indexOf(id);
      const nextIdx = (idx + 1) % prev.length;
      const next = [...prev];
      [next[idx], next[nextIdx]] = [next[nextIdx], next[idx]];
      return next;
    });
  };

  const handleCheck = () => {
    if (isCorrect) {
      setFeedback({ type: "correct", text: "Mouse to elephant — the parade is in order!" });
      actions.solvePuzzle(puzzleId);
      onSolve();
    } else {
      setFeedback({ type: "wrong", text: "Smallest first: mouse, cat, dog, horse, elephant." });
    }
  };

  return (
    <div className="relative w-full max-w-[600px] h-[380px] mx-auto flex flex-col items-center justify-center gap-4">
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#5a3a5a]/90 uppercase tracking-widest bg-[#fff8fb]/90 border border-[#ffd1dc] px-3 py-1 rounded backdrop-blur-sm shadow-lg">
        Artist: Smallest to largest — whisper to trumpet
      </div>

      <div className="w-full max-w-[520px] h-[200px] flex items-end justify-center gap-2 px-4">
        {order.map((id) => {
          const animal = animals.find((a) => a.id === id)!;
          const correctPos = correctOrder.indexOf(id);
          const currentPos = order.indexOf(id);
          const isCorrectPos = correctPos === currentPos;
          return (
            <motion.div
              key={id}
              whileHover={{ scale: 1.1, y: -10 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleSwap(id)}
              className="cursor-pointer flex flex-col items-center justify-center group relative"
            >
              <div
                className={`relative flex items-center justify-center transition-all duration-300 ${
                  isCorrectPos ? "text-[#4caf50]" : "text-[#5a3a5a]"
                }`}
                style={{
                  width: 40 + animal.size * 12,
                  height: 40 + animal.size * 12,
                  fontSize: 20 + animal.size * 6,
                }}
              >
                <span>{animal.emoji}</span>
                {isCorrectPos && (
                  <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#4caf50] border-2 border-[#fff] flex items-center justify-center text-[8px] font-bold text-white">
                    ✓
                  </div>
                )}
              </div>
              <span className="mt-1 text-[10px] font-bold text-[#5a3a5a]/80 uppercase tracking-widest">
                {animal.name}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="w-full max-w-xs p-4 rounded-xl border border-[#ffd1dc]/40 bg-[#fff8fb]/60">
        <div className="flex justify-between mb-2">
          <span className="text-[10px] font-bold text-[#5a3a5a]/70 uppercase tracking-widest">RIDDLE</span>
        </div>
        <p className="text-[11px] text-[#5a3a5a]/90 leading-relaxed text-center italic">
          "The smallest whispers, the largest trumpets. Line them whisper-to-trumpet."
        </p>
      </div>

      <div className="mt-2 text-[10px] font-mono text-[#5a3a5a]/60 uppercase tracking-widest text-center">
        Tap animals to swap — order: smallest to largest
      </div>

      {!isSolved && (
        <button
          onClick={handleCheck}
          className="px-6 py-2 rounded-xl border border-[#ffd1dc] text-[#e1bee7] font-bold uppercase tracking-widest text-xs hover:bg-[#ffd1dc] hover:text-[#5a3a5a] transition-colors"
        >
          Check Order
        </button>
      )}

      {isSolved && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-[#fff8fb]/95 backdrop-blur-md">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">🎪</div>
            <h3 className="text-xl font-bold text-[#e1bee7] mb-2">Parade Ready</h3>
            <p className="text-[#5a3a5a] text-sm">Animals in perfect order.</p>
          </div>
        </div>
      )}

      {feedback && (
        <div
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            feedback.type === "correct"
              ? "bg-[#1a4a1a] border border-[#4caf50]/50 text-[#81c784]"
              : "bg-[#4a1a1a] border border-[#f44336]/50 text-[#e57373]"
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  );
}
