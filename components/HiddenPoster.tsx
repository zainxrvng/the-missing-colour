"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * HiddenPoster: Four posters with wrong details for Chapter 3.1
 * Artist spots wrong details, others match taglines.
 */
export interface HiddenPosterProps {
  onSolve: () => void;
  puzzleId: string;
}

const posters = [
  {
    id: "p1",
    title: "Starlight",
    tagline: "One small step into the void",
    wrong: "The astronaut's shadow points the wrong way",
  },
  {
    id: "p2",
    title: "Love Bite",
    tagline: "Love at first bite",
    wrong: "The title has a backwards letter",
  },
  {
    id: "p3",
    title: "Wings of Colour",
    tagline: "Wings of colour across the sky",
    wrong: "The butterfly's wings are mismatched colours",
  },
  {
    id: "p4",
    title: "Timepiece",
    tagline: "Time is running backward",
    wrong: "The clock hands are flipped",
  },
] as const;

export function HiddenPoster({ onSolve, puzzleId }: HiddenPosterProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [found, setFound] = useState<Record<string, boolean>>({});
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const allFound = posters.every((p) => found[p.id]);

  const handleFind = (id: string) => {
    if (isSolved || found[id]) return;
    setFound((prev) => ({ ...prev, [id]: true }));
    if (allFound) {
      setFeedback({ type: "correct", text: "All four posters fixed — the gallery is whole again." });
      actions.solvePuzzle(puzzleId);
      onSolve();
    }
  };

  return (
    <div className="relative w-full max-w-[640px] h-[400px] mx-auto flex flex-col items-center justify-center gap-4">
      {/* Artist hint */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#5a3a5a]/90 uppercase tracking-widest bg-[#fff8fb]/90 border border-[#ffd1dc] px-3 py-1 rounded backdrop-blur-sm shadow-lg">
        Artist: Spot what's wrong on each poster
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-[560px]">
        {posters.map((poster) => {
          const isFound = found[poster.id];
          return (
            <motion.div
              key={poster.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => handleFind(poster.id)}
              className={`cursor-pointer relative w-full h-24 rounded-xl border-2 overflow-hidden group transition-all duration-300 ${
                isFound
                  ? "border-[#4caf50] bg-[#1a4a1a]/40"
                  : "border-[#e1bee7]/40 bg-[#fff8fb]/60"
              }`}
              style={{
                borderColor: isFound ? "#4caf50" : "#ffd1dc",
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[32px]">
                  {poster.id === "p1" ? "🚀" : poster.id === "p2" ? "💋" : poster.id === "p3" ? "🦋" : "🕰️"}
                </span>
                {!isFound && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-[#ffd1dc]/60 uppercase tracking-widest">
                      Spot the detail
                    </span>
                  </div>
                )}
              </div>
              <div className="absolute bottom-0 left-0 w-full bg-black/60 px-2 py-1">
                <span className="text-[10px] font-bold text-[#fff] uppercase tracking-widest">
                  {poster.title}
                </span>
              </div>
              {isFound && (
                <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-[#4caf50] border-2 border-[#000] flex items-center justify-center text-[10px] font-bold text-white">
                  ✓
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="w-full max-w-xs p-4 rounded-xl border border-[#ffd1dc]/40 bg-[#fff8fb]/60">
        <div className="flex justify-between mb-2">
          <span className="text-[10px] font-bold text-[#5a3a5a]/70 uppercase tracking-widest">TAGLINE CLUES</span>
          <span className="text-[10px] font-mono text-[#e1bee7]/60 uppercase">others read</span>
        </div>
        <div className="space-y-1 text-[11px] text-[#5a3a5a]/90 leading-relaxed">
          {posters.map((p) => (
            <div key={p.id} className="flex items-start gap-1">
              <span className="text-[#e1bee7]/60">"</span>
              <span>{p.tagline}</span>
              <span className="text-[#e1bee7]/60">"</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 text-[10px] font-mono text-[#5a3a5a]/60 uppercase tracking-widest text-center">
        Artist finds wrong detail · Others match tagline to poster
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
            <div className="text-6xl mb-4 animate-bounce">🖼️✨</div>
            <h3 className="text-xl font-bold text-[#e1bee7] mb-2">Posters Fixed</h3>
            <p className="text-[#5a3a5a] text-sm">The gallery sparkles again.</p>
          </div>
        </div>
      )}
    </div>
  );
}
