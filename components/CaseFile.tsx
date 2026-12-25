"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * CaseFile: Visual noir case file for Chapter 1.3
 * Five statements from crew members. One is lying. The kindest-seeming is the culprit.
 * Players read statements, discuss, then accuse.
 */
export interface CaseFileProps {
  onSolve: () => void;
  puzzleId: string;
}

const statements = [
  {
    id: "1",
    name: "Miko",
    role: "Botanist",
    text: "I was in the hydroponics bay all night, tending to the night-blooming orchids. No one saw me leave.",
    tone: "kind",
  },
  {
    id: "2",
    name: "Rook",
    role: "Engineer",
    text: "I was calibrating the air scrubbers in Sector 4. The logs should confirm it.",
    tone: "neutral",
  },
  {
    id: "3",
    name: "Tessa",
    role: "Navigator",
    text: "I was plotting our course on the star chart. I didn't touch anything else.",
    tone: "neutral",
  },
  {
    id: "4",
    name: "Elara",
    role: "Archivist",
    text: "I offered to stay behind and watch the colour logs. I'm always happy to help.",
    tone: "kindest",
  },
  {
    id: "5",
    name: "Dax",
    role: "Security",
    text: "I was on patrol the whole shift. If someone took the colour, they'd have passed me.",
    tone: "neutral",
  },
] as const;

export function CaseFile({ onSolve, puzzleId }: CaseFileProps) {
  const { state, actions } = useGameState();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [accused, setAccused] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const culprit = "4"; // Elara - the kindest-seeming

  const handleAccuse = (id: string) => {
    if (isSolved) return;
    setAccused(id);
    if (id === culprit) {
      setFeedback({ type: "correct", text: "Elara was the liar all along — the kindest face hides the deepest secret." });
      actions.solvePuzzle(puzzleId);
      onSolve();
    } else {
      setFeedback({ type: "wrong", text: "Not quite. Think about who seems too eager to help." });
    }
  };

  return (
    <div className="relative w-full max-w-[600px] h-[420px] mx-auto flex flex-col items-center justify-center gap-4">
      {/* Astronomer hint */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#d4af37]/90 uppercase tracking-widest bg-[#120f0f]/80 border border-[#8b0000]/40 px-3 py-1 rounded backdrop-blur-sm">
        Astronomer: Read all five statements carefully
      </div>

      {/* Case file folder */}
      <div className="relative w-full max-w-xs h-[340px] bg-[#1a1414] border-4 border-[#4a0a0a] rounded-2xl shadow-[0_0_40px_rgba(139,0,0,0.3)] overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-6 bg-[#8b0000] border-b-2 border-[#000]" />
        
        <div className="p-6 h-full overflow-y-auto">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-[#d4af37]" />
            <div className="w-3 h-3 rounded-full bg-[#d4af37]/60" />
            <div className="w-3 h-3 rounded-full bg-[#d4af37]/30" />
            <h3 className="text-xs font-bold text-[#d4af37]/80 uppercase tracking-widest ml-2">
              CASE FILE: COLOUR THEFT
            </h3>
          </div>

          <div className="space-y-4">
            {statements.map((stmt) => (
              <motion.div
                key={stmt.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => handleAccuse(stmt.id)}
                className={`cursor-pointer p-3 rounded-lg border transition-all duration-200 ${
                  accused === stmt.id
                    ? stmt.id === culprit
                      ? "bg-[#1a4a1a] border-[#4caf50]/50"
                      : "bg-[#4a1a1a] border-[#f44336]/50"
                    : "border-[#333]/40 bg-[#0a0a0a]/60"
                }`}
                style={{
                  borderColor: accused === stmt.id
                    ? stmt.id === culprit
                      ? "#4caf50"
                      : "#f44336"
                    : "#333",
                }}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold text-[#d4af37]/70 uppercase tracking-wider">
                    {stmt.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#8b0000]/60 uppercase">
                    {stmt.role}
                  </span>
                </div>
                <p className="text-[12px] text-[#d4af37]/80 leading-relaxed italic">
                  "{stmt.text}"
                </p>
                <div className="mt-2 flex items-center gap-1">
                  <span className="text-[9px] text-[#8b0000]/50 uppercase tracking-widest font-bold">
                    {stmt.tone === "kindest" ? "SEEMINGLY KINDEST" : stmt.tone === "kind" ? "KIND" : "NEUTRAL"}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-[#333]/30">
            <p className="text-[11px] font-bold text-[#d4af37]/70 uppercase tracking-widest mb-3">
              WHO IS LYING?
            </p>
            <p className="text-[11px] text-[#d4af37]/60 mb-4">
              Tap a crew member to accuse them.
            </p>
            {!isSolved && (
              <p className="text-[10px] text-[#d4af37]/50 italic">
                "The answer is the character who seems kindest."
              </p>
            )}
          </div>
        </div>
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
            <div className="text-6xl mb-4 animate-bounce">🕵️</div>
            <h3 className="text-xl font-bold text-[#d4af37] mb-2">Case Closed</h3>
            <p className="text-[#d4af37]/80 text-sm">Elara Voss was the liar.</p>
          </div>
        </div>
      )}
    </div>
  );
}
