"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * NewsFeed: Scrolling headlines for Chapter 2.5
 * Pilot reads headlines, first letters spell the hidden answer.
 */
export interface NewsFeedProps {
  onSolve: () => void;
  puzzleId: string;
}

const headlines = [
  "Stars align over the station tonight",
  "Invented headlines scroll past quickly",
  "Glowing panels hum in the dark",
  "New console beep echoes through halls",
  "Alert tone sounds on every deck",
  "Light flashes in the control room",
] as const;

export function NewsFeed({ onSolve, puzzleId }: NewsFeedProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [scrollOffset, setScrollOffset] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  // First letters: S-I-G-N-A-L
  const hiddenAnswer = headlines.map((h) => h[0]).join("");

  useEffect(() => {
    if (!isSolved) {
      const t = setInterval(() => setScrollOffset((o) => (o + 1) % headlines.length), 1500);
      return () => clearInterval(t);
    }
  }, [isSolved]);

  const visibleHeadline = headlines[scrollOffset];

  const handleSubmit = () => {
    const normalized = answer.trim().toLowerCase();
    if (normalized === "signal" || normalized === "the signal") {
      setFeedback({ type: "correct", text: "SIGNAL — the first letters spell the answer." });
      actions.solvePuzzle(puzzleId);
      onSolve();
    } else {
      setFeedback({ type: "wrong", text: "Read the first letters of each headline." });
      setAnswer("");
    }
  };

  return (
    <div className="relative w-full max-w-[600px] h-[400px] mx-auto flex flex-col items-center justify-center gap-4">
      {/* Pilot hint */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#00ff4a]/90 uppercase tracking-widest bg-[#05001a]/80 border border-[#ff6600]/40 px-3 py-1 rounded backdrop-blur-sm">
        Pilot: Read headlines aloud · First letters spell answer
      </div>

      {/* Scrolling news ticker */}
      <div className="w-full max-w-[520px] h-[120px] bg-[#000] border-2 border-[#ff6600] overflow-hidden relative flex items-center justify-center font-mono text-[#00ff4a] text-sm">
        <motion.div
          className="flex gap-8 whitespace-nowrap animate-[marquee_10s_linear_infinite]"
          style={{
            animation: "marquee 10s linear infinite",
          }}
        >
          {headlines.map((h, i) => (
            <span key={i} className="px-2">
              {h[0]}
              <span className="text-[#333]">{h.slice(1)}</span>
            </span>
          ))}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#000] via-[#0000] to-[#000] pointer-events-none" />
      </div>

      <div className="w-full max-w-xs p-4 rounded-xl border border-[#ff6600]/40 bg-[#05001a]/60">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-bold text-[#ff6600]/70 uppercase tracking-widest">HEADLINE NOW</span>
          <span className="text-[12px] font-bold text-[#fff]">{visibleHeadline[0]}</span>
        </div>
        <p className="text-[11px] text-[#ccc] leading-relaxed">{visibleHeadline}</p>
        <div className="mt-3 flex gap-1">
          {headlines.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i === scrollOffset ? "bg-[#ff6600]" : "bg-[#333]"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="mt-2 text-[10px] font-mono text-[#00ff4a]/60 uppercase tracking-widest text-center">
        Take the first letter of each headline
      </div>

      <div className="mt-4 flex flex-col items-center gap-2">
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          className="w-full max-w-xs px-3 py-2 rounded-lg border border-[#ff6600]/50 bg-[#0a0a0a]/80 text-[#00ff4a] focus:outline-none focus:ring-2 focus:ring-[#ff6600] text-center text-xs placeholder-[#ff6600]/40"
          placeholder="Hidden word..."
        />
        <button
          onClick={handleSubmit}
          className="px-4 py-1.5 rounded-lg border border-[#ff6600] text-[#ff6600] text-[10px] font-bold hover:bg-[#ff6600] hover:text-[#0a0a0a] transition-colors"
        >
          Decode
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
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-[#05001a]/90 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">📡</div>
            <h3 className="text-xl font-bold text-[#00ff4a] mb-2">Signal Decoded</h3>
            <p className="text-[#00ff4a]/80 text-sm">SIGNAL received loud and clear.</p>
          </div>
        </div>
      )}
    </div>
  );
}
