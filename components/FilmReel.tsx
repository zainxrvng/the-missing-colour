"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * FilmReel: Three scene cards on editing timeline for Chapter 4.4
 * Pilot reads scene logic, Artist judges visual flow, Astronomer spots countdown.
 */
export interface FilmReelProps {
  onSolve: () => void;
  puzzleId: string;
}

const scenes = [
  { id: "f1", title: "Wake", emoji: "😴", logic: "The hero wakes up alone", flow: "Starts dark and quiet" },
  { id: "f2", title: "Journey", emoji: "🚶", logic: "The hero travels through the dark", flow: "Colours gradually brighten" },
  { id: "f3", title: "Return", emoji: "🏠", logic: "The hero comes back home", flow: "Full colour and light" },
] as const;

export function FilmReel({ onSolve, puzzleId }: FilmReelProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [timeline, setTimeline] = useState<string[]>(["f3", "f1", "f2"]); // shuffled
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const correctOrder = ["f1", "f2", "f3"];
  const isCorrect = timeline.join(",") === correctOrder.join(",");

  const handleSwap = (id: string) => {
    if (isSolved) return;
    setTimeline((prev) => {
      const idx = prev.indexOf(id);
      const nextIdx = (idx + 1) % prev.length;
      const next = [...prev];
      [next[idx], next[nextIdx]] = [next[nextIdx], next[idx]];
      return next;
    });
  };

  const handleCheck = () => {
    if (isCorrect) {
      setFeedback({ type: "correct", text: "Scene order perfect — beginning, middle, end." });
      actions.solvePuzzle(puzzleId);
      onSolve();
    } else {
      setFeedback({ type: "wrong", text: "Wrong order. Beginning, then middle, then end." });
    }
  };

  return (
    <div className="relative w-full max-w-[600px] h-[380px] mx-auto flex flex-col items-center justify-center gap-4">
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#5a3a5a]/90 uppercase tracking-widest bg-[#fff8fb]/90 border border-[#ffd1dc] px-3 py-1 rounded backdrop-blur-sm shadow-lg">
        Pilot: scene logic · Artist: visual flow · Astronomer: countdown
      </div>

      {/* Editing timeline */}
      <div className="w-full max-w-[520px] h-[100px] bg-[#1a1a1a]/40 rounded-xl border border-[#333]/30 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-[#333]/30" />
        {timeline.map((id, i) => {
          const scene = scenes.find((s) => s.id === id)!;
          const correctPos = correctOrder.indexOf(id);
          const currentPos = timeline.indexOf(id);
          const isCorrectPos = correctPos === currentPos;
          return (
            <motion.div
              key={id}
              whileHover={{ scale: 1.1, y: -10 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleSwap(id)}
              className="cursor-pointer flex flex-col items-center justify-center group relative z-10"
              style={{ left: `${(i / (timeline.length - 1)) * 100}%`, transform: "translateX(-50%)" }}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isCorrectPos ? "border-[#4caf50] bg-[#1a4a1a]/40" : "border-[#e1bee7]/40 bg-[#fff8fb]/60"
                }`}
              >
                <span className="text-[24px]">{scene.emoji}</span>
                {isCorrectPos && (
                  <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#4caf50] border-2 border-[#000] flex items-center justify-center text-[8px] font-bold text-white">
                    ✓
                  </div>
                )}
              </div>
              <span className="mt-1 text-[9px] font-bold text-[#5a3a5a]/80 uppercase tracking-widest whitespace-nowrap">
                {scene.title}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Scene details */}
      <div className="w-full max-w-xs p-4 rounded-xl border border-[#ffd1dc]/40 bg-[#fff8fb]/60">
        <div className="flex justify-between mb-2">
          <span className="text-[10px] font-bold text-[#5a3a5a]/70 uppercase tracking-widest">SCENE DETAILS</span>
        </div>
        <div className="space-y-2 text-[11px] text-[#5a3a5a]/90">
          {scenes.map((s) => (
            <div key={s.id} className="flex items-start gap-2">
              <span className="text-[#e1bee7]/60 w-16">{s.emoji} {s.title}:</span>
              <span>{s.logic}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 text-[10px] font-mono text-[#5a3a5a]/60 uppercase tracking-widest text-center">
        Tap cards to swap — order: beginning → middle → end
      </div>

      {!isSolved && (
        <button
          onClick={handleCheck}
          className="px-6 py-2 rounded-xl border border-[#ffd1dc] text-[#e1bee7] font-bold uppercase tracking-widest text-xs hover:bg-[#ffd1dc] hover:text-[#5a3a5a] transition-colors"
        >
          Check Timeline
        </button>
      )}

      {isSolved && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-[#fff8fb]/95 backdrop-blur-md">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">🎬</div>
            <h3 className="text-xl font-bold text-[#e1bee7] mb-2">Film Complete</h3>
            <p className="text-[#5a3a5a] text-sm">The Editing Days remembered.</p>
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
