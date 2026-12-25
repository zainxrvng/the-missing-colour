"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * ControlPanels: Visual override sequence for Chapter 2.3
 * Three panels flash lights. Each player only sees one panel.
 * They must call out what they see and rebuild the sequence together.
 */
export interface ControlPanelsProps {
  onSolve: () => void;
  puzzleId: string;
}

export function ControlPanels({ onSolve, puzzleId }: ControlPanelsProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [sequence, setSequence] = useState<string[]>([]);
  const [playerInput, setPlayerInput] = useState<string[]>([]);
  const [currentPanel, setCurrentPanel] = useState(0);
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // The secret sequence: red, green, blue
  const secretSequence = ["red", "green", "blue"];
  const panelColors = ["#ff6600", "#00ff4a", "#00aaff"]; // Pilot orange, green, blue

  // Start the sequence on mount
  useEffect(() => {
    if (!isSolved && !isPlaying) {
      setIsPlaying(true);
      let i = 0;
      const interval = setInterval(() => {
        setCurrentPanel(i % 3);
        setSequence((prev) => [...prev, secretSequence[i % 3]]);
        i++;
        if (i >= 6) {
          setIsPlaying(false);
          setCurrentPanel(-1);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, []);

  const panelColor = (index: number) => {
    if (index === 0) return "#ff6600"; // Astronomer sees panel 1 - orange
    if (index === 1) return "#00ff4a"; // Pilot sees panel 2 - green
    if (index === 2) return "#00aaff"; // Artist sees panel 3 - blue
    return "#333";
  };

  const handleInput = (color: string) => {
    if (isSolved) return;
    setPlayerInput((prev) => [...prev, color]);
    if (playerInput.length + 1 === secretSequence.length) {
      const full = [...playerInput, color];
      const correct = full.every((c, i) => c === secretSequence[i]);
      if (correct) {
        setFeedback({ type: "correct", text: "Sequence complete — override accepted." });
        actions.solvePuzzle(puzzleId);
        onSolve();
      } else {
        setFeedback({ type: "wrong", text: "SYNC RATE DROPPING. Try again." });
        setPlayerInput([]);
      }
    }
  };

  const reset = () => {
    setPlayerInput([]);
    setFeedback(null);
  };

  return (
    <div className="relative w-full max-w-[600px] h-[400px] mx-auto flex flex-col items-center justify-center gap-6">
      {/* Pilot hint - system status */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#00ff4a]/90 uppercase tracking-widest bg-[#05001a]/80 border border-[#ff6600]/40 px-3 py-1 rounded backdrop-blur-sm">
        Pilot: Watch your panel — call out the color
      </div>

      {/* Three control panels */}
      <div className="flex gap-4 w-full justify-center">
        {["astronomer", "pilot", "artist"].map((playerId, index) => {
          const color = panelColor(index);
          const isActive = currentPanel === index && isPlaying;
          const label = playerId === "astronomer" ? "Panel 1" : playerId === "pilot" ? "Panel 2" : "Panel 3";
          const playerLabel = playerId === "astronomer" ? "Astronomer" : playerId === "pilot" ? "Pilot" : "Artist";

          return (
            <motion.div
              key={playerId}
              whileHover={{ scale: 1.02 }}
              className="relative w-20 h-32 rounded-xl border-4 border-[#333] bg-[#0a0a0a] flex flex-col items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.8)] transition-all duration-300"
              style={{
                borderColor: isActive ? color : "#333",
                boxShadow: isActive ? `0 0 40px ${color}` : "0 0 30px rgba(0,0,0,0.8)",
                backgroundColor: isActive ? `${color}20` : "#0a0a0a",
              }}
            >
              <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-[#00ff4a]/60 uppercase tracking-widest">
                {label}
              </div>
              <div
                className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-[#444] flex items-center justify-center relative overflow-hidden"
                style={{
                  backgroundColor: isActive ? color : "#1a1a1a",
                  boxShadow: isActive ? `0 0 20px ${color}` : "0 0 10px rgba(0,0,0,0.5)",
                }}
              >
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transition: "opacity 0.3s ease",
                    backgroundColor: "rgba(255,255,255,0.3)",
                  }}
                />
                <span
                  className="relative z-10 text-[20px]"
                  style={{ color: isActive ? "#fff" : "#333" }}
                >
                  {isActive ? "●" : "○"}
                </span>
              </div>
              <div className="mt-2 text-[10px] font-mono text-[#333] uppercase tracking-widest">
                {playerLabel}
              </div>
              {!isSolved && (
                <button
                  onClick={() => handleInput(color)}
                  className="absolute bottom-2 w-12 h-6 rounded-lg border border-[#444] bg-[#1a1a1a] text-[10px] font-bold text-[#888] hover:bg-[#333] hover:text-[#fff] hover:border-[#fff] transition-colors disabled:opacity-50"
                  disabled={isPlaying || isSolved}
                >
                  INPUT
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Sequence display */}
      <div className="w-full max-w-xs px-4">
        <div className="flex gap-2 h-8 items-center justify-center">
          {sequence.map((color, i) => (
            <div
              key={i}
              className="w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300"
              style={{
                backgroundColor: color === "red" ? "#ff6600" : color === "green" ? "#00ff4a" : "#00aaff",
                borderColor: i < playerInput.length ? "#fff" : "#333",
                transform: i < playerInput.length ? "scale(1.1)" : "scale(1)",
              }}
            />
          ))}
        </div>
        <p className="text-[10px] font-mono text-[#00ff4a]/70 mt-2 text-center uppercase tracking-widest">
          {isPlaying ? "SEQUENCE PLAYING..." : playerInput.length > 0 ? "YOUR INPUT" : "WATCH THE PANELS"}
        </p>
      </div>

      {/* Answer input for direct entry */}
      {!isSolved && playerInput.length > 0 && (
        <div className="mt-4 flex flex-col items-center gap-2">
          <input
            type="text"
            value=""
            onChange={(e) => {
              const val = e.target.value.toLowerCase();
              if (val === "red" || val === "green" || val === "blue") {
                handleInput(val);
              }
            }}
            className="w-full max-w-xs px-4 py-2 rounded-lg border border-[#ff6600]/50 bg-[#0a0a0a]/80 text-[#00ff4a] focus:outline-none focus:ring-2 focus:ring-[#ff6600] text-center text-xs placeholder-[#ff6600]/40"
            placeholder="Type color (red/green/blue)..."
          />
          <button
            onClick={reset}
            className="text-[10px] text-[#ff6600]/60 underline hover:text-[#ff6600]"
          >
            Reset sequence
          </button>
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

      {isSolved && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-black/80 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">⚡</div>
            <h3 className="text-xl font-bold text-[#ff6600] mb-2">Override Accepted</h3>
            <p className="text-[#ff6600]/80 text-sm">Control room systems restored.</p>
          </div>
        </div>
      )}
    </div>
  );
}
