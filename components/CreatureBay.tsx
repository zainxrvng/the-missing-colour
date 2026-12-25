"use client";

import { useState } from "react";
import { motion, DragControls } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * CreatureBay: Drag creatures to correct cages for Chapter 2.2
 * Artist matches colours and shapes, Pilot knows cage logic.
 */
export interface CreatureBayProps {
  onSolve: () => void;
  puzzleId: string;
}

const creatures = [
  { id: "c1", name: "Crumb-Catcher", color: "#00aaff", cage: 1, habit: "ground", shape: "round" },
  { id: "c2", name: "Puff-Hopper", color: "#ffd1dc", cage: 2, habit: "ground", shape: "round" },
  { id: "c3", name: "Vine-Clinger", color: "#00ff4a", cage: 3, habit: "climb", shape: "climb" },
  { id: "c4", name: "Glow-Nibbler", color: "#ffd700", cage: 4, habit: "ground", shape: "round" },
  { id: "c5", name: "Echo-Squeaker", color: "#e1bee7", cage: 5, habit: "climb", shape: "climb" },
  { id: "c6", name: "Moon-Gazer", color: "#d4af37", cage: 6, habit: "ground", shape: "round" },
] as const;

export function CreatureBay({ onSolve, puzzleId }: CreatureBayProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  const [placed, setPlaced] = useState<Record<string, number>>({});
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const allPlaced = Object.keys(placed).length === creatures.length;
  const allCorrect = creatures.every((c) => placed[c.id] === c.cage);

  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const handleDragEnd = (creatureId: string, cageNumber: number) => {
    if (isSolved) return;
    const creature = creatures.find((c) => c.id === creatureId);
    if (!creature) return;
    setPlaced((prev) => {
      const next = { ...prev, [creatureId]: cageNumber };
      const allDone = Object.keys(next).length === creatures.length;
      const allCorrect = creatures.every((c) => next[c.id] === c.cage);
      if (allDone && allCorrect) {
        setFeedback({ type: "correct", text: "All creatures in their right cages — Creature Bay secure." });
        actions.solvePuzzle(puzzleId);
        onSolve();
      } else if (allDone) {
        setFeedback({ type: "wrong", text: "Something's not right. Check colours and habits." });
      }
      return next;
    });
  };

  const creatureInCage = (creatureId: string) => placed[creatureId];

  return (
    <div className="relative w-full max-w-[640px] h-[400px] mx-auto flex flex-col items-center justify-center gap-4">
      {/* Artist hint */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#5a3a5a]/90 uppercase tracking-widest bg-[#fff8fb]/90 border border-[#ffd1dc] px-3 py-1 rounded backdrop-blur-sm shadow-lg">
        Artist: Match colour & shape · Pilot: cage logic
      </div>

      {/* Cage bay */}
      <div className="relative w-full max-w-[560px] h-[240px] bg-[#1a1a1a]/40 rounded-2xl border border-[#333]/30 overflow-hidden flex items-center justify-center p-4">
        {/* Cages */}
        {[1, 2, 3, 4, 5, 6].map((cageNum) => {
          const creatureHere = creatures.find((c) => placed[c.id] === cageNum);
          const correctCreature = creatures.find((c) => c.cage === cageNum);
          const isCorrect = creatureHere && correctCreature && creatureHere.id === correctCreature.id;
          return (
            <motion.div
              key={cageNum}
              whileHover={{ scale: 1.02 }}
              className="relative w-16 h-20 rounded-lg border-2 border-[#333] bg-[#0a0a0a] flex flex-col items-center justify-center shadow-inner transition-all duration-300 group"
              style={{
                borderColor: isCorrect ? "#00ff4a" : creatureHere ? "#ff6600" : "#333",
                backgroundColor: isCorrect ? "#1a4a1a" : creatureHere ? "#4a1a1a" : "#0a0a0a",
              }}
            >
              <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] font-bold text-[#333] uppercase">
                C{cageNum}
              </div>
              {creatureHere && (
                <motion.div
                  className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                  style={{
                    backgroundColor: creatureHere.color,
                    boxShadow: `0 0 15px ${creatureHere.color}`,
                    transform: isCorrect ? "scale(1.1)" : "scale(1)",
                  }}
                >
                  <span className="text-[16px]">🐾</span>
                </motion.div>
              )}
              {!creatureHere && (
                <div className="w-8 h-8 rounded-full border-2 border-[#333]/50" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Creatures to drag */}
      <div className="flex gap-4 w-full justify-center px-4">
        {creatures.map((creature) => {
          const isPlaced = creatureInCage(creature.id);
          return (
            <motion.div
              key={creature.id}
              drag="x"
              dragConstraints={{ left: 0, right: 560 }}
              onDragEnd={(event, info) => {
                if (isSolved || isPlaced) return;
                // Determine which cage was dropped on based on x position
                const cageWidth = 560 / 6;
                const cageNumber = Math.floor((info.point.x + 280) / cageWidth) + 1;
                if (cageNumber >= 1 && cageNumber <= 6) {
                  handleDragEnd(creature.id, cageNumber);
                }
              }}
              className={`relative w-14 h-14 rounded-full flex items-center justify-center shadow-lg cursor-grab active:cursor-grabbing transition-all duration-300 ${
                isPlaced ? "opacity-50 grayscale" : ""
              }`}
              style={{
                backgroundColor: creature.color,
                boxShadow: `0 0 20px ${creature.color}`,
                opacity: isPlaced ? 0.5 : 1,
              }}
            >
              <span className="text-[20px]">🐾</span>
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-bold uppercase tracking-wider text-[#333]">
                {creature.name}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-2 text-[10px] font-mono text-theme-highlight/60 uppercase tracking-widest text-center">
        Drag creatures to cages — colour & habit match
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
            <div className="text-6xl mb-4 animate-bounce">🐾</div>
            <h3 className="text-xl font-bold text-[#00ff4a] mb-2">Creatures Secure</h3>
            <p className="text-[#00ff4a]/80 text-sm">Every creature home.</p>
          </div>
        </div>
      )}
    </div>
  );
}
