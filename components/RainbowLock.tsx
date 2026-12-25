"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * RainbowLock: Visual rainbow dial lock for Chapter 3.4
 * Six dials must be set in rainbow order: red, orange, yellow, green, blue, purple.
 */
export interface RainbowLockProps {
  onSolve: () => void;
  puzzleId: string;
}

export function RainbowLock({ onSolve, puzzleId }: RainbowLockProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const rainbowColors = ["#ff0000", "#ff6600", "#ffd700", "#00ff4a", "#00aaff", "#8b00ff"];
  const rainbowNames = ["Red", "Orange", "Yellow", "Green", "Blue", "Purple"];
  const [dials, setDials] = useState<number[]>([0, 0, 0, 0, 0, 0]);
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const allCorrect = dials.every((d, i) => d === i);

  const handleDialChange = (index: number, value: number) => {
    if (isSolved) return;
    setDials((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleSubmit = () => {
    if (allCorrect) {
      setFeedback({ type: "correct", text: "The rainbow lock clicks open — colour floods the gallery!" });
      actions.solvePuzzle(puzzleId);
      onSolve();
    } else {
      setFeedback({ type: "wrong", text: "Hmm, the colors don't quite match the rainbow. Try again." });
    }
  };

  return (
    <div className="relative w-full max-w-[560px] h-[420px] mx-auto flex flex-col items-center justify-center gap-6">
      {/* Artist hint */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#5a3a5a]/90 uppercase tracking-widest bg-[#fff8fb]/90 border border-[#ffd1dc] px-3 py-1 rounded backdrop-blur-sm shadow-lg">
        Artist: Set dials in rainbow order
      </div>

      {/* Rainbow arc background */}
      <div className="relative w-full h-24 rounded-full border-16 border-transparent bg-theme-surface flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 rounded-full border-16 border-transparent" />
        <div className="absolute inset-0 rounded-full border-8 border-transparent" />
        {/* Rotating gradient arc */}
        <div className="absolute inset-0 rounded-full border-8 border-transparent" style={{
          borderImage: `linear-gradient(to right, ${rainbowColors.join(",")}) 1`,
          borderImageSlice: "1",
          animation: "rainbowRotate 4s linear infinite",
        }} />
        <div className="absolute inset-4 rounded-full bg-[#fff0f5] z-10 flex items-center justify-center">
          <div className="text-center">
            <div className="text-[10px] font-bold text-[#5a3a5a]/60 uppercase tracking-widest mb-1">
              Rainbow Lock
            </div>
            <div className="text-2xl font-bold text-[#e1bee7]">🌈</div>
          </div>
        </div>
      </div>

      {/* Six dials */}
      <div className="flex gap-3 w-full justify-center">
        {dials.map((value, index) => {
          const color = rainbowColors[index];
          const isCorrect = value === index;
          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-16 h-24 rounded-xl border-4 border-[#e1bee7] flex flex-col items-center justify-center shadow-lg transition-all duration-300 group"
              style={{
                borderColor: isCorrect ? color : "#e1bee7",
                backgroundColor: isCorrect ? `${color}20` : "#fff8fb",
                boxShadow: isCorrect ? `0 0 30px ${color}` : "0 0 20px rgba(0,0,0,0.05)",
              }}
            >
              <button
                onClick={() => handleDialChange(index, (value + 1) % 6)}
                className={`w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                  isCorrect ? "border-[#fff] shadow-[0_0_15px_#fff]" : "border-transparent"
                }`}
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 15px ${color}`,
                }}
              />
              <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#5a3a5a]">
                {rainbowNames[index]}
              </span>
              <span className={`text-[9px] ${isCorrect ? "text-[#4caf50] font-bold" : "text-[#e1bee7]/60"}`}>
                {isCorrect ? "✓" : "○"}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-2 text-[10px] font-mono text-[#5a3a5a]/60 uppercase tracking-widest text-center">
        Set dials: Red → Orange → Yellow → Green → Blue → Purple
      </div>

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

      {isSolved && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-[#fff8fb]/95 backdrop-blur-md">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">✨</div>
            <h3 className="text-xl font-bold text-[#e1bee7] mb-2">Rainbow Unlocked</h3>
            <p className="text-[#5a3a5a] text-sm">The gallery bursts into colour.</p>
          </div>
        </div>
      )}
    </div>
  );
}
