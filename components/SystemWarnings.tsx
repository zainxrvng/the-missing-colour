"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * SystemWarnings: Flashing alert panels for Chapter 2.1
 * Pilot reads codes from legend, Astronomer matches code numbers to star positions.
 */
export interface SystemWarningsProps {
  onSolve: () => void;
  puzzleId: string;
}

const alertPanels = [
  { id: "A", code: "7-14", system: "NAV ARRAY", starPos: "North beacon — blinking off-sync" },
  { id: "B", code: "3-09", system: "LIFE SUPPORT", starPos: "East cluster — nominal" },
  { id: "C", code: "11-02", system: "COMM ARRAY", starPos: "South drift — stable" },
  { id: "D", code: "7-14", system: "NAV ARRAY", starPos: "Duplicate — confirms nav fault" },
] as const;

export function SystemWarnings({ onSolve, puzzleId }: SystemWarningsProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [flashingPanel, setFlashingPanel] = useState(0);
  const [flashOn, setFlashOn] = useState(false);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  useEffect(() => {
    if (!isSolved) {
      const t1 = setInterval(() => setFlashingPanel((p) => (p + 1) % alertPanels.length), 900);
      const t2 = setInterval(() => setFlashOn((f) => !f), 200);
      return () => { clearInterval(t1); clearInterval(t2); };
    }
  }, [isSolved]);

  const activePanel = alertPanels[flashingPanel];

  const handleSubmit = () => {
    const normalized = answer.trim().toLowerCase();
    if (normalized === "nav array" || normalized === "navigation array" || normalized === "nav") {
      setFeedback({ type: "correct", text: "Nav Array confirmed — code 7-14 matches the north beacon." });
      actions.solvePuzzle(puzzleId);
      onSolve();
    } else {
      setFeedback({ type: "wrong", text: "SYNC RATE DROPPING. Check the star positions." });
      setAnswer("");
    }
  };

  return (
    <div className="relative w-full max-w-[600px] h-[400px] mx-auto flex flex-col items-center justify-center gap-4">
      {/* Pilot hint */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#00ff4a]/90 uppercase tracking-widest bg-[#05001a]/80 border border-[#ff6600]/40 px-3 py-1 rounded backdrop-blur-sm">
        Pilot: Read codes — Astronomer match to stars
      </div>

      {/* Flashing alert panels */}
      <div className="flex gap-3 w-full justify-center items-end h-[200px]">
        {alertPanels.map((panel, i) => {
          const isActive = flashingPanel === i;
          const isFlashing = isActive && flashOn;
          return (
            <motion.div
              key={panel.id}
              whileHover={{ scale: 1.05 }}
              className="w-16 h-24 rounded-lg border-2 border-[#333] bg-[#0a0a0a] flex flex-col items-center justify-center shadow-lg transition-all duration-300 group"
              style={{
                backgroundColor: isActive ? "#1a1a1a" : "#0a0a0a",
                borderColor: isActive ? "#ff6600" : "#333",
                boxShadow: isActive
                  ? `0 0 ${isFlashing ? 40 : 20}px rgba(255,102,0,${isFlashing ? 0.6 : 0.3})`
                  : "0 0 10px rgba(0,0,0,0.5)",
                opacity: isActive ? 1 : 0.6,
              }}
            >
              <div
                className="w-10 h-10 rounded-full border border-[#333] flex items-center justify-center mb-2 relative"
                style={{
                  backgroundColor: isActive ? "#ff6600" : "#1a1a1a",
                  boxShadow: isActive ? `0 0 20px #ff6600` : "none",
                }}
              >
                <span className="text-[16px]" style={{ color: isActive ? "#fff" : "#333" }}>
                  {isActive ? "●" : "○"}
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-[10px] font-mono font-bold text-[#00ff4a]/80 uppercase tracking-widest">
                  {panel.id}
                </span>
                <span className="text-[9px] text-[#888] font-mono">{panel.code}</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full bg-[#000]/60 px-2 py-1">
                <span className="text-[9px] font-bold text-[#333] uppercase tracking-widest">
                  {panel.system}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Code legend */}
      <div className="w-full max-w-xs p-4 rounded-xl border border-[#ff6600]/40 bg-[#05001a]/60">
        <div className="flex justify-between mb-2">
          <span className="text-[10px] font-bold text-[#ff6600]/70 uppercase tracking-widest">CODE LEGEND</span>
          <span className="text-[10px] font-mono text-[#00ff4a]/60">7-14 = NAV ARRAY</span>
        </div>
        <div className="space-y-1">
          {alertPanels.map((p) => (
            <div key={p.id} className="flex justify-between items-center">
              <span className="text-[11px] font-mono text-[#ccc]">{p.code}</span>
              <span className="text-[11px] font-mono text-[#00ff4a]/60">{p.system}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Star position hint */}
      <div className="w-full max-w-xs p-4 rounded-xl border border-[#d4af37]/40 bg-[#120f0f]/60">
        <div className="flex justify-between mb-2">
          <span className="text-[10px] font-bold text-[#d4af37]/70 uppercase tracking-widest">STAR POSITIONS</span>
          <span className="text-[10px] font-mono text-[#8b0000]/60">from Chapter 1</span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[11px] font-mono text-[#ccc]">7-14</span>
            <span className="text-[11px] font-mono text-[#d4af37]/60">North beacon</span>
          </div>
        </div>
      </div>

      <div className="mt-2 text-[10px] font-mono text-[#00ff4a]/60 uppercase tracking-widest text-center">
        Which system is failing? Match codes to stars.
      </div>

      <div className="mt-4 flex flex-col items-center gap-2">
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          className="w-full max-w-xs px-3 py-2 rounded-lg border border-[#ff6600]/50 bg-[#0a0a0a]/80 text-[#00ff4a] focus:outline-none focus:ring-2 focus:ring-[#ff6600] text-center text-xs placeholder-[#ff6600]/40"
          placeholder="System name..."
        />
        <button
          onClick={handleSubmit}
          className="px-4 py-1.5 rounded-lg border border-[#ff6600] text-[#ff6600] text-[10px] font-bold hover:bg-[#ff6600] hover:text-[#0a0a0a] transition-colors"
        >
          Confirm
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
            <div className="text-6xl mb-4 animate-bounce">⚡</div>
            <h3 className="text-xl font-bold text-[#ff6600] mb-2">System Stable</h3>
            <p className="text-[#ff6600]/80 text-sm">Nav Array back online.</p>
          </div>
        </div>
      )}
    </div>
  );
}
