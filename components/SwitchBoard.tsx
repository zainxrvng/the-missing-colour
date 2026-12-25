"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * SwitchBoard: Chapter 2.6 lock - three switches flipped in order
 */
export interface SwitchBoardProps {
  onSolve: () => void;
  puzzleId: string;
}

export function SwitchBoard({ onSolve, puzzleId }: SwitchBoardProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [switches, setSwitches] = useState<boolean[]>([false, false, false]);
  const [flipOrder, setFlipOrder] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const correctOrder = [0, 1, 2];
  const isCorrectOrder = flipOrder.join(",") === correctOrder.join(",");

  const handleFlip = (index: number) => {
    if (isSolved) return;
    setSwitches((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
    setFlipOrder((prev) => {
      const next = [...prev, index];
      if (next.length === 3) {
        if (next.join(",") === correctOrder.join(",")) {
          setFeedback({ type: "correct", text: "All switches engaged — Neon Orange returns!" });
          actions.solvePuzzle(puzzleId);
          onSolve();
        } else {
          setFeedback({ type: "wrong", text: "Wrong order. Flip 1, then 2, then 3." });
          setTimeout(() => {
            setSwitches([false, false, false]);
            setFlipOrder([]);
            setFeedback(null);
          }, 1000);
        }
      }
      return next;
    });
  };

  return (
    <div className="relative w-full max-w-[520px] h-[320px] mx-auto flex flex-col items-center justify-center gap-6">
      {/* Pilot hint */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#00ff4a]/90 uppercase tracking-widest bg-[#05001a]/80 border border-[#ff6600]/40 px-3 py-1 rounded backdrop-blur-sm">
        Pilot: Flip switches 1 → 2 → 3
      </div>

      <div className="w-full max-w-xs flex flex-col items-center justify-center gap-8">
        {[0, 1, 2].map((i) => {
          const isOn = switches[i];
          const wasFlipped = flipOrder.includes(i);
          const flipPosition = flipOrder.indexOf(i);
          return (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleFlip(i)}
              className="cursor-pointer relative flex flex-col items-center justify-center group"
            >
              <div
                className={`w-16 h-32 rounded-xl border-4 border-[#333] bg-[#0a0a0a] shadow-lg flex items-center justify-center transition-all duration-300 ${
                  isOn
                    ? "border-[#ff6600] bg-[#1a1a1a] shadow-[0_0_20px_#ff6600]"
                    : "border-[#333] bg-[#05001a]"
                }`}
              >
                {/* Switch lever */}
                <motion.div
                  className="w-6 h-14 rounded-full bg-[#333] border-2 border-[#111] shadow-lg absolute"
                  style={{
                    top: isOn ? 4 : 20,
                    left: 5,
                    transform: `rotate(${isOn ? -15 : 15}deg)`,
                  }}
                />
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-[#333] uppercase tracking-widest">
                  SWITCH {i + 1}
                </div>
                {flipPosition >= 0 && (
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#ff6600] flex items-center justify-center text-[10px] font-bold text-white">
                    {flipPosition + 1}
                  </div>
                )}
              </div>
              <span className={`mt-2 text-[10px] font-mono ${
                isOn ? "text-[#00ff4a]" : "text-[#333]"
              } uppercase tracking-widest`}>
                {isOn ? "ON" : "OFF"}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-2 text-[10px] font-mono text-theme-highlight/60 uppercase tracking-widest text-center">
        Flip in order: Switch 1 → Switch 2 → Switch 3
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
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-[#05001a]/90 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">🔌</div>
            <h3 className="text-xl font-bold text-[#ff6600] mb-2">Power Restored</h3>
            <p className="text-[#ff6600]/80 text-sm">Neon Orange floods the control room.</p>
          </div>
        </div>
      )}
    </div>
  );
}
