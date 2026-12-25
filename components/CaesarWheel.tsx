"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * CaesarWheel: Visual cipher wheel for Chapter 1.2
 * Players rotate the wheel to find the shift number hidden in the ribbon bow (Artist's card).
 * The Astronomer decodes the message using the shift.
 */
export interface CaesarWheelProps {
  onSolve: () => void;
  puzzleId: string;
}

export function CaesarWheel({ onSolve, puzzleId }: CaesarWheelProps) {
  const { state, actions } = useGameState();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [shift, setShift] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const encoded = "SVVR DOHYL AOL JVSVBY ZSLWZ"; // Caesar shift 7 of "LOOK WHERE THE COLOUR SLEEPS"

  // Decode with current shift
  const decoded = encoded
    .split("")
    .map((char) => {
      if (char === " ") return " ";
      const code = char.charCodeAt(0) - 65;
      const decodedCode = (code - shift + 26) % 26;
      return String.fromCharCode(decodedCode + 65);
    })
    .join("");

  const handleSubmit = () => {
    const normalized = answer.trim().toLowerCase();
    if (
      normalized === "look where the colour sleeps" ||
      normalized === "where the colour sleeps"
    ) {
      setFeedback({ type: "correct", text: "That's it — the colour sleeps in the vault." });
      actions.solvePuzzle(puzzleId);
      onSolve();
    } else {
      setFeedback({ type: "wrong", text: "The stars don't align that way. Look again." });
      setAnswer("");
    }
  };

  const wheelRotation = shift * 15; // Each shift rotates 15 degrees

  return (
    <div className="relative w-full max-w-[500px] h-[500px] mx-auto flex flex-col items-center justify-center">
      {/* Artist hint - ribbon bow in corner */}
      <div className="absolute top-4 right-4 z-20 text-[11px] font-bold text-[#ffd1dc]/90 uppercase tracking-widest bg-[#1a0f0f]/80 border border-[#8b0000]/40 px-3 py-1 rounded backdrop-blur-sm">
        Artist: Ribbon bow shows shift 7
      </div>

      {/* Rotating outer wheel */}
      <motion.div
        className="relative w-64 h-64 rounded-full border-8 border-[#8b0000]/40 bg-[#120f0f]/80 flex items-center justify-center"
        style={{
          transform: `rotate(${wheelRotation}deg)`,
          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {/* Inner wheel - static letters */}
        <div className="w-48 h-48 rounded-full border-4 border-[#d4af37]/30 bg-[#0a0a0a]/60 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            {encoded.split("").map((char, i) => {
              const angle = (i * 36) / encoded.length;
              const radius = 60;
              const x = radius * Math.cos(((angle - 90) * Math.PI) / 180);
              const y = radius * Math.sin(((angle - 90) * Math.PI) / 180);
              return (
                <div
                  key={i}
                  className="absolute text-[#d4af37] font-mono font-bold text-sm"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: "translate(-50%, -50%)",
                    opacity: isSolved ? 0.6 : 1,
                  }}
                >
                  {char}
                </div>
              );
            })}
          </div>
          {/* Center - decoded message */}
          <div className="relative z-10 text-center">
            <div className="text-[10px] font-bold text-[#8b0000]/60 uppercase tracking-widest mb-1">
              Decoded Message
            </div>
            <div className="text-xl font-mono text-[#d4af37] font-bold leading-tight">
              {decoded}
            </div>
          </div>
        </div>

        {/* Shift indicator */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-left-4 border-transparent border-right-4 border-transparent border-bottom-8 border-[#d4af37]" />

        {/* Shift controls */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-2">
          <button
            onClick={() => setShift((s) => (s + 1) % 26)}
            className="w-8 h-8 rounded-full border border-[#d4af37] text-[#d4af37] text-xs font-bold hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-colors"
          >
            ▲
          </button>
          <span className="text-[#d4af37] font-mono font-bold text-xs">Shift {shift}</span>
          <button
            onClick={() => setShift((s) => (s - 1 + 26) % 26)}
            className="w-8 h-8 rounded-full border border-[#d4af37] text-[#d4af37] text-xs font-bold hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-colors"
          >
            ▼
          </button>
        </div>
      </motion.div>

      {/* Answer input */}
      {!isSolved && (
        <div className="mt-8 flex flex-col items-center gap-3">
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            className="w-full max-w-xs px-4 py-3 rounded-xl border border-[#d4af37]/50 bg-[#120f0f]/80 text-[#d4af37] focus:outline-none focus:ring-2 focus:ring-[#d4af37] text-center placeholder-[#d4af37]/40"
            placeholder="Type the decoded message..."
          />
          <button
            onClick={handleSubmit}
            className="px-6 py-2 rounded-xl border border-[#d4af37] text-[#d4af37] font-bold uppercase tracking-widest text-xs hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-colors"
          >
            Enter
          </button>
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
      )}

      {isSolved && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-black/80 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">🌠</div>
            <h3 className="text-xl font-bold text-[#d4af37] mb-2">Cipher Decoded</h3>
            <p className="text-[#d4af37]/80 text-sm">"Look where the colour sleeps."</p>
          </div>
        </div>
      )}
    </div>
  );
}
