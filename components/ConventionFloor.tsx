"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * ConventionFloor: Route planning map for Chapter 2.4
 * Pilot reads stall logic, Artist judges visual flow.
 */
export interface ConventionFloorProps {
  onSolve: () => void;
  puzzleId: string;
}

const stalls = [
  { id: "s1", name: "Merch", x: 20, y: 25, type: "north" },
  { id: "s2", name: "Prints", x: 50, y: 15, type: "artist" },
  { id: "s3", name: "Plushies", x: 80, y: 35, type: "south" },
  { id: "s4", name: "Food", x: 50, y: 75, type: "exit" },
] as const;

export function ConventionFloor({ onSolve, puzzleId }: ConventionFloorProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [route, setRoute] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const correctRoute = ["s1", "s2", "s3", "s4"];
  const isCorrect = route.join(",") === correctRoute.join(",");

  const handleVisit = (id: string) => {
    if (isSolved || route.includes(id)) return;
    setRoute((prev) => [...prev, id]);
    if (route.length + 1 === correctRoute.length) {
      const full = [...route, id];
      if (full.join(",") === correctRoute.join(",")) {
        setFeedback({ type: "correct", text: "Route complete — GeekCon badge earned!" });
        actions.solvePuzzle(puzzleId);
        onSolve();
      } else {
        setFeedback({ type: "wrong", text: "Wrong route. Follow the stalls in order." });
        setRoute([]);
      }
    }
  };

  return (
    <div className="relative w-full max-w-[600px] h-[400px] mx-auto flex flex-col items-center justify-center gap-4">
      {/* Pilot hint */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#00ff4a]/90 uppercase tracking-widest bg-[#05001a]/80 border border-[#ff6600]/40 px-3 py-1 rounded backdrop-blur-sm">
        Pilot: Stall logic · Artist: visual flow
      </div>

      {/* Convention map */}
      <div className="relative w-full max-w-[520px] h-[260px] bg-[#0a0a0a]/40 rounded-2xl border border-[#333]/30 overflow-hidden flex items-center justify-center p-2">
        <div className="absolute inset-0" style={{
          backgroundImage:
            "radial-gradient(2px 2px at 20% 30%, #ff6600/20, transparent), radial-gradient(2px 2px at 80% 70%, #00ff4a/20, transparent)",
          backgroundRepeat: "repeat",
          backgroundSize: "120px 120px, 100px 100px",
        }} />
        
        {stalls.map((stall) => {
          const visited = route.includes(stall.id);
          const isCurrent = route.length > 0 && route[route.length - 1] === stall.id;
          const nextIndex = correctRoute.indexOf(stall.id);
          const isNext = route.length === nextIndex;
          return (
            <motion.div
              key={stall.id}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleVisit(stall.id)}
              className={`absolute cursor-pointer flex flex-col items-center justify-center transition-all duration-300 ${
                visited ? "opacity-60" : "opacity-100"
              }`}
              style={{
                left: `${stall.x}%`,
                top: `${stall.y}%`,
                filter: isNext ? "drop-shadow(0 0 10px #ff6600)" : "none",
              }}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${visited ? "bg-[#333] border-[#666] text-[#666]" : isNext ? "bg-[#ff6600] border-[#fff] text-[#fff] shadow-[0_0_15px_#ff6600]" : "bg-[#1a1a1a] border-[#ff6600]/40 text-[#ff6600]/60"}`}
              >
                <span className="text-[10px] font-bold">{stall.name[0]}</span>
              </div>
              <span className={`absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-bold uppercase tracking-wider whitespace-nowrap ${visited ? "text-[#666]" : "text-theme-highlight/80"}`}>
                {stall.name}
              </span>
            </motion.div>
          );
        })}

        {/* Route line */}
        {route.length > 1 && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <polyline
              points={route.map((id) => {
                const s = stalls.find((st) => st.id === id);
                return s ? `${s.x},${s.y}` : "0,0";
              }).join(" ")}
              fill="none"
              stroke="#ff6600"
              strokeWidth="3"
              strokeDasharray="8,4"
            />
          </svg>
        )}
      </div>

      <div className="mt-2 text-[10px] font-mono text-theme-highlight/60 uppercase tracking-widest text-center">
        Visit stalls in order: Merch → Prints → Plushies → Food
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
            <div className="text-6xl mb-4 animate-bounce">🎫</div>
            <h3 className="text-xl font-bold text-[#ff6600] mb-2">Badge Earned</h3>
            <p className="text-[#ff6600]/80 text-sm">GeekCon collectible saved to Archive.</p>
          </div>
        </div>
      )}
    </div>
  );
}
