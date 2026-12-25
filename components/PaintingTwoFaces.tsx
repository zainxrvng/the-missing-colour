"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * PaintingTwoFaces: Slider painting for Chapter 3.3
 * Astronomer reads left message, Pilot reads right, Artist combines.
 */
export interface PaintingTwoFacesProps {
  onSolve: () => void;
  puzzleId: string;
}

export function PaintingTwoFaces({ onSolve, puzzleId }: PaintingTwoFacesProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [tilt, setTilt] = useState(0); // -100 to 100
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const leftMessage = "The colour sleeps in the dark, waiting.";
  const rightMessage = "It returns only when we act together, all three.";

  const showLeft = tilt < -30;
  const showRight = tilt > 30;
  const showCenter = tilt >= -30 && tilt <= 30;

  const handleSubmit = () => {
    const normalized = answer.trim().toLowerCase();
    if (
      normalized === "colour returns together" ||
      normalized === "together colour returns" ||
      normalized === "colour returns when we act together"
    ) {
      setFeedback({ type: "correct", text: "Both faces read as one — colour returns together." });
      actions.solvePuzzle(puzzleId);
      onSolve();
    } else {
      setFeedback({ type: "wrong", text: "Combine both hidden messages." });
      setAnswer("");
    }
  };

  return (
    <div className="relative w-full max-w-[560px] h-[400px] mx-auto flex flex-col items-center justify-center gap-4">
      {/* Artist hint */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#5a3a5a]/90 uppercase tracking-widest bg-[#fff8fb]/90 border border-[#ffd1dc] px-3 py-1 rounded backdrop-blur-sm shadow-lg">
        Artist: Slide painting · Combine both messages
      </div>

      {/* Painting */}
      <div
        className="w-full max-w-[400px] h-[200px] rounded-2xl border-4 border-[#e1bee7] bg-[#fff8fb] relative overflow-hidden shadow-xl transition-all duration-300"
        style={{
          transform: `rotate(${tilt * 0.15}deg) scale(${1 + Math.abs(tilt) * 0.002})`,
          filter: isSolved ? "drop-shadow(0 0 20px #e1bee7)" : "none",
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="text-center">
            <div className="text-4xl mb-2">
              {showLeft ? "🌙" : showRight ? "☀️" : "🖼️"}
            </div>
            <div className="text-[12px] font-bold text-[#5a3a5a]/80 uppercase tracking-widest">
              {showLeft ? "LEFT FACE" : showRight ? "RIGHT FACE" : "TILT TO REVEAL"}
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-bold text-[#e1bee7]/60 uppercase tracking-widest">
          TILT: {tilt}
        </div>
      </div>

      {/* Slider */}
      <div className="w-full max-w-[400px]">
        <div className="flex justify-between mb-2 text-[10px] font-bold text-[#5a3a5a]/60 uppercase tracking-widest">
          <span>Astronomer reads left</span>
          <span>Artist combines</span>
          <span>Pilot reads right</span>
        </div>
        <input
          type="range"
          min="-100"
          max="100"
          value={tilt}
          onChange={(e) => setTilt(Number(e.target.value))}
          className="w-full accent-[#e1bee7] h-2 bg-[#333] rounded-lg appearance-none cursor-pointer"
        />
      </div>

      {/* Messages */}
      <div className="flex gap-4 w-full max-w-[520px]">
        <div className="flex-1 p-4 rounded-xl border border-[#8b0000]/40 bg-[#120f0f]/40 text-[#d4af37]/80 text-sm leading-relaxed">
          {showLeft ? (
            <>
              <p className="font-bold text-[#d4af37] mb-1">LEFT MESSAGE:</p>
              <p className="italic">{leftMessage}</p>
            </>
          ) : (
            <p className="text-[#d4af37]/30 italic">Slide left to reveal...</p>
          )}
        </div>
        <div className="flex-1 p-4 rounded-xl border border-[#ff6600]/40 bg-[#1a0033]/40 text-[#00ff4a]/80 text-sm leading-relaxed">
          {showRight ? (
            <>
              <p className="font-bold text-[#00ff4a] mb-1">RIGHT MESSAGE:</p>
              <p className="italic">{rightMessage}</p>
            </>
          ) : (
            <p className="text-[#00ff4a]/30 italic">Slide right to reveal...</p>
          )}
        </div>
      </div>

      <div className="mt-2 text-[10px] font-mono text-[#5a3a5a]/60 uppercase tracking-widest text-center">
        Slide the painting — both players read, Artist combines
      </div>

      <div className="mt-4 flex flex-col items-center gap-2">
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          className="w-full max-w-xs px-3 py-2 rounded-lg border border-[#ffd1dc]/50 bg-[#fff8fb]/80 text-[#5a3a5a] focus:outline-none focus:ring-2 focus:ring-[#ffd1dc] text-center placeholder-[#5a3a5a]/40 text-sm"
          placeholder="Combined message..."
        />
        <button
          onClick={handleSubmit}
          className="px-4 py-1.5 rounded-lg border border-[#ffd1dc] text-[#e1bee7] text-[10px] font-bold hover:bg-[#ffd1dc] hover:text-[#5a3a5a] transition-colors"
        >
          Combine
        </button>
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
            <h3 className="text-xl font-bold text-[#e1bee7] mb-2">Two Faces, One Truth</h3>
            <p className="text-[#5a3a5a] text-sm">Colour returns together.</p>
          </div>
        </div>
      )}
    </div>
  );
}
