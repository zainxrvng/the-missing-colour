"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * FinalCipher: Jigsaw assembled from clues for Chapter 4.5
 * Answer: STAR
 */
export interface FinalCipherProps {
  onSolve: () => void;
  puzzleId: string;
}

const clues = [
  { id: "c1", text: "Look where the colour sleeps", source: "Chapter 1" },
  { id: "c2", text: "SIGNAL", source: "Chapter 2" },
  { id: "c3", text: "Colour returns together", source: "Chapter 3" },
  { id: "c4", text: "You carry each other", source: "Chapter 4" },
] as const;

export function FinalCipher({ onSolve, puzzleId }: FinalCipherProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [assembled, setAssembled] = useState<Record<string, boolean>>({});
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const handlePlace = (id: string) => {
    if (isSolved || assembled[id]) return;
    setAssembled((prev) => ({ ...prev, [id]: true }));
    if (Object.keys(assembled).length + 1 === clues.length) {
      setTimeout(() => {
        setFeedback({ type: "correct", text: "All clues assembled — the thief is STAR." });
        actions.solvePuzzle(puzzleId);
        onSolve();
      }, 500);
    }
  };

  const handleSubmit = () => {
    const normalized = answer.trim().toLowerCase();
    if (normalized === "star") {
      setFeedback({ type: "correct", text: "STAR — the caretaker AI hid the colour." });
      actions.solvePuzzle(puzzleId);
      onSolve();
    } else {
      setFeedback({ type: "wrong", text: "The clues all point to one name." });
      setAnswer("");
    }
  };

  return (
    <div className="relative w-full max-w-[600px] h-[400px] mx-auto flex flex-col items-center justify-center gap-4">
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#5a3a5a]/90 uppercase tracking-widest bg-[#fff8fb]/90 border border-[#ffd1dc] px-3 py-1 rounded backdrop-blur-sm shadow-lg">
        All players: Assemble the jigsaw from every clue
      </div>

      {/* Jigsaw pieces */}
      <div className="flex flex-wrap justify-center gap-3 w-full max-w-[520px]">
        {clues.map((clue) => {
          const isPlaced = assembled[clue.id];
          return (
            <motion.div
              key={clue.id}
              whileHover={{ scale: 1.05 }}
              onClick={() => handlePlace(clue.id)}
              className={`cursor-pointer relative w-20 h-16 rounded-xl border-2 flex flex-col items-center justify-center group transition-all duration-300 ${
                isPlaced
                  ? "border-[#4caf50] bg-[#1a4a1a]/40 text-[#4caf50]/80"
                  : "border-[#e1bee7]/40 bg-[#fff8fb]/60 text-[#5a3a5a]/80"
              }`}
              style={{
                borderColor: isPlaced ? "#4caf50" : "#ffd1dc",
              }}
            >
              <span className="text-[10px] font-bold uppercase tracking-widest leading-tight text-center px-1">
                {clue.text}
              </span>
              <span className="absolute bottom-1 right-1 text-[8px] font-bold text-[#333]/40">
                {clue.source}
              </span>
              {isPlaced && (
                <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#4caf50] border-2 border-[#000] flex items-center justify-center text-[9px] font-bold text-white">
                  ✓
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-2 text-[10px] font-mono text-[#5a3a5a]/60 uppercase tracking-widest text-center">
        Tap each clue to assemble the message
      </div>

      <div className="mt-4 flex flex-col items-center gap-2">
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          className="w-full max-w-xs px-3 py-2 rounded-lg border border-[#ffd1dc]/50 bg-[#fff8fb]/80 text-[#5a3a5a] focus:outline-none focus:ring-2 focus:ring-[#ffd1dc] text-center placeholder-[#5a3a5a]/40 text-sm"
          placeholder="Who is the thief?"
        />
        <button
          onClick={handleSubmit}
          className="px-4 py-1.5 rounded-lg border border-[#ffd1dc] text-[#e1bee7] text-[10px] font-bold hover:bg-[#ffd1dc] hover:text-[#5a3a5a] transition-colors"
        >
          Reveal Thief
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
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-[#0a0a0a]/90 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">⭐</div>
            <h3 className="text-xl font-bold text-[#d4af37] mb-2">Thief Revealed</h3>
            <p className="text-[#d4af37]/80 text-sm">STAR — the caretaker AI.</p>
          </div>
        </div>
      )}
    </div>
  );
}
