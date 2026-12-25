"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * StarLock: Visual star-shaped lock for Chapter 1.4
 * Enter the combined answer from puzzles 1.1-1.3 into five points of a star.
 */
export interface StarLockProps {
  onSolve: () => void;
  puzzleId: string;
}

export function StarLock({ onSolve, puzzleId }: StarLockProps) {
  const { state, actions } = useGameState();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [answers, setAnswers] = useState<string[]>(["", "", "", "", ""]);
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  // The correct combined answer split into 5 words
  const correctWords = ["fox", "look", "where", "the", "colour"];
  // Alternative: "sleeps elara" - but spec says combined answer
  const fullCorrect = "fox look where the colour sleeps elara";

  const allFilled = answers.every((a) => a.trim() !== "");

  const handleSubmit = () => {
    const combined = answers.map((a) => a.trim().toLowerCase()).join(" ");
    if (combined === fullCorrect) {
      setFeedback({ type: "correct", text: "The star lock clicks open — Midnight Blue returns!" });
      actions.solvePuzzle(puzzleId);
      onSolve();
    } else {
      setFeedback({ type: "wrong", text: "The star doesn't align. Check each word from the three puzzles." });
      setAnswers(answers.map(() => ""));
    }
  };

  const handleWordChange = (index: number, value: string) => {
    if (isSolved) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  // Star point positions around a circle
  const starPoints = [
    { angle: -90, x: 50, y: 10 },   // top
    { angle: 18,  x: 95, y: 35 },   // upper right
    { angle: 126, x: 5,  y: 65 },   // lower left
    { angle: 198, x: 95, y: 65 },   // lower right
    { angle: 306, x: 5,  y: 35 },   // upper left
  ];

  return (
    <div className="relative w-full max-w-[520px] h-[420px] mx-auto flex flex-col items-center justify-center gap-6">
      {/* Pilot hint */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#00ff4a]/90 uppercase tracking-widest bg-[#05001a]/80 border border-[#ff6600]/40 px-3 py-1 rounded backdrop-blur-sm">
        Pilot: Enter the combined phrase
      </div>

      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Star shape background */}
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <polygon
            points="50,10 61,35 95,35 68,57 79,91 50,70 21,91 32,57 5,35 39,35"
            fill="none"
            stroke="#d4af37"
            strokeWidth="3"
            className="transition-all duration-500"
            style={{
              opacity: isSolved ? 1 : 0.3,
            }}
          />
        </svg>

        {/* Five answer points on the star */}
        {starPoints.map((point, i) => {
          const word = answers[i];
          const isCorrect = word.trim().toLowerCase() === correctWords[i];
          return (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="absolute flex flex-col items-center justify-center cursor-pointer group"
              style={{
                left: `${point.x}%`,
                top: `${point.y}%`,
                transform: `rotate(${-point.angle}deg)`,
              }}
            >
              <button
                onClick={() => {}}
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 group-focus-within:ring-2 ${
                  isSolved || isCorrect
                    ? "bg-[#4caf50] border-[#fff] text-[#fff] shadow-[0_0_20px_rgba(76,175,80,0.5)]"
                    : word.trim() !== ""
                      ? "bg-[#333] border-[#d4af37]/50 text-[#d4af37]/50"
                      : "bg-[#0a0a0a] border-[#333] text-[#333]"
                }`}
                style={{
                  borderColor: isCorrect ? "#fff" : word.trim() !== "" ? "#d4af37" : "#333",
                }}
              >
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  {word || String.fromCharCode(65 + i)}
                </span>
              </button>
              <input
                type="text"
                maxLength={10}
                value={word}
                onChange={(e) => handleWordChange(i, e.target.value)}
                onBlur={() => {
                  if (allFilled) {
                    // Auto-check when all filled
                  }
                }}
                className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-6 rounded border border-[#d4af37]/50 bg-[#0a0a0a] text-[#d4af37] text-[10px] text-center font-mono focus:outline-none focus:ring-1 focus:ring-[#d4af37] placeholder-[#d4af37]/40"
                placeholder="A"
                disabled={isSolved}
              />
              <span
                className={`absolute -top-12 left-1/2 -translate-x-1/2 text-[9px] ${
                  isCorrect ? "text-[#4caf50] font-bold" : "text-theme-highlight/50"
                } uppercase tracking-widest`}
              >
                {isCorrect ? "✓" : String.fromCharCode(65 + i)}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-2 text-[10px] font-mono text-theme-highlight/60 uppercase tracking-widest text-center">
        Five words from three puzzles — enter one per star point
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

      {!isSolved && (
        <button
          onClick={handleSubmit}
          disabled={!allFilled}
          className="mt-4 px-6 py-2 rounded-xl border border-[#d4af37] text-[#d4af37] font-bold uppercase tracking-widest text-xs hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Turn the star
        </button>
      )}

      {isSolved && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-[#0a0a0a]/90 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">⭐</div>
            <h3 className="text-xl font-bold text-[#d4af37] mb-2">Star Unlocked</h3>
            <p className="text-[#d4af37]/80 text-sm">Midnight Blue flows back into the station.</p>
          </div>
        </div>
      )}
    </div>
  );
}
