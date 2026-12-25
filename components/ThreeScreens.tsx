"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * ThreeScreens: Visual screen ordering for Chapter 4.3
 * Three screens (laptop, small TV, big TV) show a growing picture.
 * Order them smallest to biggest. Answer: "together".
 */
export interface ThreeScreensProps {
  onSolve: () => void;
  puzzleId: string;
}

export function ThreeScreens({ onSolve, puzzleId }: ThreeScreensProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const screens = [
    { id: "laptop", label: "Laptop", size: "w-24 h-16", icon: "💻", order: 1 },
    { id: "tv", label: "Small TV", size: "w-32 h-20", icon: "📺", order: 2 },
    { id: "bigTV", label: "Big TV", size: "w-40 h-24", icon: "🖥️", order: 3 },
  ];

  const [order, setOrder] = useState<string[]>(["bigTV", "laptop", "tv"]); // shuffled start
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const correctOrder = ["laptop", "tv", "bigTV"];
  const isCorrect = order.join(",") === correctOrder.join(",");

  const handleSwap = (id1: string, id2: string) => {
    if (isSolved) return;
    setOrder((prev) => {
      const next = [...prev];
      const i1 = next.indexOf(id1);
      const i2 = next.indexOf(id2);
      [next[i1], next[i2]] = [next[i2], next[i1]];
      return next;
    });
  };

  const handleSubmit = () => {
    if (isCorrect) {
      setFeedback({ type: "correct", text: "Laptop → TV → Big TV. Together, they show the whole picture." });
      actions.solvePuzzle(puzzleId);
      onSolve();
    } else {
      setFeedback({ type: "wrong", text: "Smallest to biggest — laptop first, then TV, then big TV." });
    }
  };

  return (
    <div className="relative w-full max-w-[600px] h-[400px] mx-auto flex flex-col items-center justify-center gap-6">
      {/* Hint */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#5a3a5a]/90 uppercase tracking-widest bg-[#fff8fb]/90 border border-[#ffd1dc] px-3 py-1 rounded backdrop-blur-sm shadow-lg">
        Pilot: Order smallest to biggest
      </div>

      {/* Growing picture background */}
      <div className="relative w-full h-32 bg-[#0a0a0a]/40 rounded-2xl border border-[#333]/30 overflow-hidden flex items-center justify-center mb-4">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#000] opacity-80" />
        <div className="relative z-10 text-center">
          <div className="text-[10px] font-bold text-[#666]/60 uppercase tracking-widest mb-1">
            Growing Picture
          </div>
          <div className="text-6xl">🖼️</div>
        </div>
      </div>

      {/* Three screens in current order */}
      <div className="flex gap-4 w-full justify-center">
        {order.map((screenId) => {
          const screen = screens.find((s) => s.id === screenId);
          if (!screen) return null;
          const correctPos = correctOrder.indexOf(screenId);
          const currentPos = order.indexOf(screenId);
          const isCorrectPos = correctPos === currentPos;
          return (
            <motion.div
              key={screenId}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSwap(screenId, order[(order.indexOf(screenId) + 1) % order.length])}
              className="cursor-pointer relative group"
            >
              <div
                className={`relative ${screen.size} rounded-lg border-8 border-[#333] bg-[#000] shadow-2xl overflow-hidden transition-all duration-300 group`}
                style={{
                  borderColor: isCorrectPos ? "#00ff4a" : "#333",
                  boxShadow: isCorrectPos ? "0 0 30px rgba(0,255,74,0.4)" : "0 0 20px rgba(0,0,0,0.5)",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[40px]">{screen.icon}</span>
                </div>
                <div className="absolute bottom-0 left-0 w-full bg-[#000]/60 px-2 py-1">
                  <span className="text-[10px] font-bold text-[#333] uppercase tracking-widest">
                    {screen.label}
                  </span>
                </div>
                {isCorrectPos && (
                  <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-[#4caf50] border-2 border-[#000] flex items-center justify-center text-[10px] font-bold text-white">
                    ✓
                  </div>
                )}
              </div>
              <span className="mt-2 text-[10px] font-bold text-theme-accent/70 uppercase tracking-widest">
                #{currentPos + 1}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-2 text-[10px] font-mono text-theme-accent/60 uppercase tracking-widest text-center">
        Click screens to swap — order: smallest to biggest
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
          className="mt-4 px-6 py-2 rounded-xl border border-theme-accent text-theme-accent font-bold uppercase tracking-widest text-xs hover:bg-theme-accent hover:text-theme-bg transition-colors"
        >
          Confirm Order
        </button>
      )}

      {isSolved && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-[#0a0a0a]/90 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">🖼️✨</div>
            <h3 className="text-xl font-bold text-[#00ff4a] mb-2">Screens Aligned</h3>
            <p className="text-[#00ff4a]/80 text-sm">Together, the picture is whole.</p>
          </div>
        </div>
      )}
    </div>
  );
}
