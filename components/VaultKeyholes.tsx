"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * VaultKeyholes: Visual three-key vault for Chapter 4.1
 * Each player carries another player's phrase to a different keyhole.
 * Astronomer's phrase ("it started here") → Pilot's keyhole
 * Pilot's phrase → Artist's keyhole
 * Artist's phrase → Astronomer's keyhole
 */
export interface VaultKeyholesProps {
  onSolve: () => void;
  puzzleId: string;
}

export function VaultKeyholes({ onSolve, puzzleId }: VaultKeyholesProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const keyholes = [
    {
      id: "pilot",
      label: "Pilot's Keyhole",
      icon: "🔧✦",
      color: "#ff6600",
      correctPhrase: "it started here",
      description: "The Astronomer's phrase — the PC and first line of code",
    },
    {
      id: "artist",
      label: "Artist's Keyhole",
      icon: "🖌️🌈",
      color: "#ffd1dc",
      correctPhrase: "the colour returns",
      description: "The Pilot's phrase",
    },
    {
      id: "astronomer",
      label: "Astronomer's Keyhole",
      icon: "🔭",
      color: "#d4af37",
      correctPhrase: "together",
      description: "The Artist's phrase",
    },
  ];

  const [inputs, setInputs] = useState<Record<string, string>>({
    pilot: "",
    artist: "",
    astronomer: "",
  });

  const allFilled = Object.values(inputs).every((v) => v.trim() !== "");
  const allCorrect = keyholes.every((kh) => inputs[kh.id].trim().toLowerCase() === kh.correctPhrase);

  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const handleInput = (keyholeId: string, value: string) => {
    if (isSolved) return;
    setInputs((prev) => ({ ...prev, [keyholeId]: value }));
  };

  const handleSubmit = () => {
    if (allCorrect) {
      setFeedback({ type: "correct", text: "All three keys turn — you carry each other." });
      actions.solvePuzzle(puzzleId);
      onSolve();
    } else {
      setFeedback({ type: "wrong", text: "The keyholes don't accept that. Remember: you carry each other's phrases." });
    }
  };

  return (
    <div className="relative w-full max-w-[640px] h-[420px] mx-auto flex flex-col items-center justify-center gap-6">
      {/* Hint - you carry each other */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 text-[11px] font-bold text-theme-highlight/90 uppercase tracking-widest bg-theme-surface/90 border border-theme-accent px-3 py-1 rounded backdrop-blur-sm">
        Each player gives their phrase to a different player
      </div>

      {/* Three keyholes */}
      <div className="flex gap-6 w-full justify-center">
        {keyholes.map((kh) => {
          const value = inputs[kh.id];
          const isCorrect = value.trim().toLowerCase() === kh.correctPhrase;
          return (
            <motion.div
              key={kh.id}
              whileHover={{ scale: 1.02 }}
              className="relative w-20 h-32 flex flex-col items-center justify-center group"
            >
              {/* Keyhole slot */}
              <div
                className="w-16 h-20 rounded-xl border-4 border-[#333] bg-[#1a1a1a] flex items-center justify-center relative shadow-lg transition-all duration-300 group"
                style={{
                  borderColor: isCorrect ? kh.color : "#333",
                  boxShadow: isCorrect ? `0 0 30px ${kh.color}` : "0 0 20px rgba(0,0,0,0.3)",
                  backgroundColor: isCorrect ? `${kh.color}20` : "#1a1a1a",
                }}
              >
                {/* Keyhole shape */}
                <div className="w-4 h-8 rounded-t-full border-2 border-[#333] bg-[#0a0a0a]" />
                <div className="w-6 h-6 rounded-full bg-[#333] mt-1" />
                {/* Glow when correct */}
                {isCorrect && (
                  <div className="absolute inset-0 rounded-xl border-2 border-[#fff]/50 animate-pulse" />
                )}
              </div>

              <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-8 text-[10px] font-bold uppercase tracking-widest text-theme-highlight/70">
                {kh.label}
              </div>

              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -mb-8 text-[10px] font-mono text-theme-highlight/60 text-center w-32">
                {kh.description}
              </div>

              {/* Input */}
              {!isSolved && (
                <div className="absolute bottom-[-45px] left-1/2 -translate-x-1/2 w-32">
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => handleInput(kh.id, e.target.value)}
                    className="w-full px-2 py-1.5 rounded border border-theme-accent/50 bg-theme-surface/80 text-theme-highlight text-[10px] text-center font-mono focus:outline-none focus:ring-1 focus:ring-theme-accent placeholder-theme-accent/40"
                    placeholder="Phrase..."
                  />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-4 text-[10px] font-mono text-theme-accent/60 uppercase tracking-widest text-center">
        Astronomer → Pilot · Pilot → Artist · Artist → Astronomer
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

      <button
        onClick={handleSubmit}
        disabled={!allFilled}
        className="mt-6 px-6 py-2 rounded-xl border border-theme-accent text-theme-accent font-bold uppercase tracking-widest text-xs hover:bg-theme-accent hover:text-theme-bg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Turn the keys
      </button>

      {isSolved && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-[#0a0a0a]/90 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">🗝️</div>
            <h3 className="text-xl font-bold text-[#d4af37] mb-2">Vault Open</h3>
            <p className="text-[#d4af37]/80 text-sm">You carry each other.</p>
          </div>
        </div>
      )}
    </div>
  );
}
