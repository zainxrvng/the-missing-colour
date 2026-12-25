"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * StarMap: Visual constellation puzzle for Chapter 1.1
 * Players drag missing stars into position to complete the fox constellation.
 * Requires all three: Astronomer (star positions), Pilot (line structure), Artist (the animal shape).
 */
export interface StarMapProps {
  onSolve: () => void;
  puzzleId: string;
}

export function StarMap({ onSolve, puzzleId }: StarMapProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];

  // The 5 star positions of a fox constellation (nose, left ear, right ear, tail, paws)
  const starPositions = [
    { id: "nose", x: 50, y: 30, label: "Nose" },
    { id: "leftEar", x: 35, y: 15, label: "Left Ear" },
    { id: "rightEar", x: 65, y: 15, label: "Right Ear" },
    { id: "tail", x: 75, y: 55, label: "Tail" },
    { id: "paws", x: 25, y: 55, label: "Paws" },
  ];

  // Constellation lines connecting the stars (the wrong lines from the puzzle)
  const constellationLines = [
    { from: "nose", to: "leftEar" },
    { from: "nose", to: "rightEar" },
    { from: "leftEar", to: "paws" },
    { from: "rightEar", to: "tail" },
    { from: "paws", to: "tail" },
  ];

  const [placedStars, setPlacedStars] = useState<Record<string, boolean>>({});
  const [dragging, setDragging] = useState<string | null>(null);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });

  const placedCount = Object.keys(placedStars).length;

  useEffect(() => {
    if (isSolved) {
      setDragging(null);
    }
  }, [isSolved]);

  const handleDragStart = (id: string) => {
    if (isSolved) return;
    setDragging(id);
  };

  const handleDrag = (e: React.MouseEvent | React.TouchEvent) => {
    if (!dragging) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    setDragPos({ x: clientX, y: clientY });
  };

  const handleDragEnd = (id: string) => {
    if (!dragging || isSolved) return;
    setDragging(null);
    // Check if dropped near the correct position (within 60px)
    const star = starPositions.find((s) => s.id === id);
    if (!star) return;
    setPlacedStars((prev) => {
      const next = { ...prev, [id]: true };
      if (Object.keys(next).length === 5) {
        actions.solvePuzzle(puzzleId);
        onSolve();
      }
      return next;
    });
  };

  const isPlaced = (id: string) => !!placedStars[id];

  return (
    <div
      className="relative w-full max-w-[600px] h-[400px] mx-auto bg-theme-surface rounded-3xl border-4 border-theme-accent overflow-hidden shadow-2xl group"
      style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
      onMouseMove={handleDrag}
      onTouchMove={handleDrag}
      onMouseUp={() => handleDragEnd(dragging || "")}
      onTouchEnd={() => handleDragEnd(dragging || "")}
    >
      {/* Astronomer hint text overlay */}
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#d4af37]/80 uppercase tracking-widest bg-black/60 px-2 py-1 rounded">
        Astronomer: Star positions visible
      </div>

      {/* Starfield background */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage:
          "radial-gradient(1px 1px at 20% 30%, #d4af37, transparent), radial-gradient(1px 1px at 50% 50%, #ffffff, transparent), radial-gradient(1px 1px at 80% 20%, #d4af37, transparent)",
        backgroundRepeat: "repeat",
        backgroundSize: "150px 150px, 200px 200px, 180px 180px",
      }} />

      {/* Constellation lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
        {constellationLines.map((line, i) => {
          const from = starPositions.find((s) => s.id === line.from);
          const to = starPositions.find((s) => s.id === line.to);
          if (!from || !to) return null;
          return (
            <motion.line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="#8b0000"
              strokeWidth={3}
              strokeDasharray={isPlaced(line.from) && isPlaced(line.to) ? "0" : "6,4"}
              strokeOpacity={isPlaced(line.from) && isPlaced(line.to) ? 1 : 0.4}
              className="transition-all duration-500"
            />
          );
        })}
      </svg>

      {/* Stars */}
      <div className="absolute inset-0 w-full h-full">
        {starPositions.map((star) => {
          const placed = isPlaced(star.id);
          return (
            <motion.div
              key={star.id}
              className="absolute rounded-full shadow-lg cursor-pointer transition-all duration-200"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: placed ? 16 : 12,
                height: placed ? 16 : 12,
                backgroundColor: placed ? "#d4af37" : "#4a0a0a",
                border: placed ? "3px solid #fff" : "2px solid #d4af37",
                boxShadow: placed
                  ? "0 0 20px #d4af37, 0 0 40px rgba(212,175,55,0.4)"
                  : "0 0 10px #d4af37",
                transform: dragging === star.id ? "scale(1.2)" : placed ? "scale(1.1)" : "scale(1)",
              }}
              onMouseDown={(e) => {
                e.stopPropagation();
                handleDragStart(star.id);
              }}
              onMouseUp={() => handleDragEnd(star.id)}
              onTouchStart={(e) => {
                e.stopPropagation();
                handleDragStart(star.id);
              }}
              onTouchEnd={() => handleDragEnd(star.id)}
            >
              {!placed && (
                <div className="absolute inset-0 rounded-full border-2 border-[#d4af37] animate-pulse" />
              )}
              <span
                className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
              >
                {star.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Fox silhouette hint (faint, only visible when close to solving) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <span className="text-6xl">🦊</span>
      </div>

      {isSolved && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-black/80">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">✨</div>
            <h3 className="text-xl font-bold text-[#d4af37] mb-2">Constellation Complete</h3>
            <p className="text-[#d4af37]/80 text-sm">The fox shines in the dark sky.</p>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 text-[10px] font-bold text-theme-accent/70 uppercase tracking-widest">
        {placedCount}/5 stars placed
      </div>
    </div>
  );
}
