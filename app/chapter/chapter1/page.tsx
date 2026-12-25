"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";
import { PuzzleShell } from "@/components/PuzzleShell";
import { PlayerBadge } from "@/components/PlayerBadge";
import { TurnPrompt } from "@/components/TurnPrompt";
import { StarMap } from "@/components/StarMap";
import { CaesarWheel } from "@/components/CaesarWheel";
import { CaseFile } from "@/components/CaseFile";
import { StarLock } from "@/components/StarLock";
import Chapter1Data from "@/content/chapter1.json";
import { useRouter } from "next/navigation";

interface Chapter1DataType {
  chapter: {
    id: string;
    title: string;
    player: string;
    theme: string;
    restoredColour: string;
    intro: string;
  };
  puzzles: Array<{
    id: string;
    title: string;
    story: string;
    turnPrompt: string;
    answers: string[];
    hints: Array<{ level: 1 | 2 | 3; text: string }>;
    revealCards: Record<string, string>;
  }>;
}

const data = Chapter1Data as Chapter1DataType;

const VISUAL_PUZZLES: Record<string, React.FC<any>> = {
  "1.1": StarMap,
  "1.2": CaesarWheel,
  "1.3": CaseFile,
  "1.4": StarLock,
};

export default function Chapter1() {
  const { state, actions } = useGameState();
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  const [revealed, setRevealed] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (theme !== "astronomer") setTheme("astronomer");
  }, [theme, setTheme]);

  const puzzleIds = data.puzzles.map((p) => p.id);
  const solvedCount = puzzleIds.filter((id) => !!state.solvedPuzzles[id]).length;
  const allSolved = solvedCount === puzzleIds.length;

  const isRevealed = (puzzleId: string, playerId: string) =>
    (revealed[puzzleId] || []).includes(playerId);

  const toggleReveal = (puzzleId: string, playerId: string) => {
    setRevealed((prev) => {
      const current = prev[puzzleId] || [];
      if (current.includes(playerId)) return prev;
      return { ...prev, [puzzleId]: [...current, playerId] };
    });
  };

  const cardStyle: Record<string, string> = {
    astronomer: "bg-[#120f0f]/80 border border-[#8b0000]/40 text-[#d4af37] shadow-[0_0_20px_rgba(139,0,0,0.2)]",
    pilot: "bg-[#1a0033]/80 border border-[#ff6600]/40 text-[#00ff4a] shadow-[0_0_20px_rgba(255,102,0,0.2)]",
    artist: "bg-[#fff0f5]/80 border border-[#ffd1dc]/40 text-[#5a3a5a] shadow-[0_0_20px_rgba(255,209,220,0.2)]",
  };

  return (
    <div className="min-h-screen w-full theme-bg text-theme-highlight flex flex-col items-center justify-center overflow-x-hidden relative">
      {/* Atmospheric background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-60">
        <div className="atmosphere-stars" />
        <div className="atmosphere-embers" />
      </div>

      {/* Header */}
      <div className="z-10 w-full max-w-[600px] px-4 mb-6 flex flex-col items-center gap-4 text-center">
        <div className="flex items-center gap-2 text-xs font-bold text-theme-accent/70 uppercase tracking-widest shrink-0">
          <span className="w-2 h-2 rounded-full bg-theme-accent animate-pulse" />
          Chapter 1 · The Star Chart
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-theme-accent tracking-tight leading-tight truncate-2">
          {data.chapter.title}
        </h1>
        <p className="text-theme-highlight/80 text-sm leading-relaxed max-w-md truncate-2">
          {data.chapter.intro}
        </p>
        <div className="flex gap-2 sm:gap-3">
          <PlayerBadge playerId="astronomer" size="sm" />
          <PlayerBadge playerId="pilot" size="sm" />
          <PlayerBadge playerId="artist" size="sm" />
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-[600px] px-4 mb-8 overflow-x-auto">
        <div className="h-2 bg-theme-surface rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-gradient-to-r from-[#8b0000] via-[#ff6600] to-[#ffd1dc] transition-all duration-500"
            style={{ width: `${(solvedCount / puzzleIds.length) * 100}%` }}
          />
        </div>
        <p className="text-xs text-theme-accent/60 uppercase tracking-widest">
          {solvedCount} of {puzzleIds.length} puzzles solved
        </p>
      </div>

      {/* Puzzles */}
      <div className="w-full max-w-[600px] px-4 pb-20 space-y-8 overflow-x-auto">
        {data.puzzles.map((puzzle) => {
          const isSolved = !!state.solvedPuzzles[puzzle.id];
          const VisualComponent = VISUAL_PUZZLES[puzzle.id];

          return (
            <motion.div
              key={puzzle.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="relative group overflow-x-auto"
            >
              <PuzzleShell
                puzzleId={puzzle.id}
                title={puzzle.title}
                story={puzzle.story}
                answers={puzzle.answers}
                hints={puzzle.hints}
                onSolve={() => {
                  actions.unlockBadge("astronomer");
                }}
              >
                <TurnPrompt message={puzzle.turnPrompt} leadPlayer="astronomer" />

                {VisualComponent ? (
                  <div className="mt-6 overflow-x-auto">
                    <VisualComponent onSolve={() => {}} puzzleId={puzzle.id} />
                  </div>
                ) : (
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 overflow-x-auto">
                    {["astronomer", "pilot", "artist"].map((playerId) => {
                      const shown = isRevealed(puzzle.id, playerId);
                      return (
                        <motion.div
                          key={playerId}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => toggleReveal(puzzle.id, playerId)}
                          className={`p-3 sm:p-4 rounded-xl border cursor-pointer relative overflow-hidden group-reveal shrink-0 ${cardStyle[playerId]} ${
                            shown ? "bg-theme-accent/10 border-theme-accent/60" : "opacity-80"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold uppercase tracking-wider opacity-70 shrink-0">
                              {playerId === "astronomer" ? "Astronomer" : playerId === "pilot" ? "Pilot" : "Artist"}
                            </span>
                            <span className="text-[10px]">{shown ? "👁️" : "👁️‍🗨️"}</span>
                          </div>
                          <AnimatePresence>
                            {shown && (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="text-sm leading-relaxed truncate-2"
                              >
                                {puzzle.revealCards[playerId]}
                              </motion.div>
                            )}
                            {!shown && (
                              <div className="h-6 sm:h-8 flex items-center justify-center text-[9px] sm:text-[10px] opacity-60 uppercase tracking-widest font-bold shrink-0">
                                Tap to reveal
                              </div>
                            )}
                          </AnimatePresence>
                          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-theme-accent/20 flex items-center justify-center text-[9px] font-bold opacity-50 group-hover:opacity-100 transition-opacity shrink-0">
                            ?
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}

                {isSolved && (
                  <div className="mt-4 p-3 rounded-lg border border-[#4caf50]/40 bg-[#1a4a1a]/40 text-[#81c784] text-xs text-center truncate-2">
                    Solved — {data.chapter.restoredColour} flows back into the station.
                  </div>
                )}
              </PuzzleShell>
            </motion.div>
          );
        })}
      </div>

      {/* Chapter complete */}
      <AnimatePresence>
        {allSolved && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 flex flex-col items-center justify-center gap-4 max-w-[400px] w-full px-4 text-center py-20 overflow-x-auto"
          >
            <div className="w-24 h-24 rounded-full border-4 border-[#d4af37] flex items-center justify-center mb-6 animate-pulse shadow-[0_0_40px_rgba(212,175,55,0.4)]">
              <span className="text-5xl">🌌</span>
            </div>
            <h2 className="text-3xl font-bold text-[#d4af37] truncate-2">Midnight Blue returns</h2>
            <p className="text-theme-highlight/80 text-sm leading-relaxed truncate-2">
              The star chart is whole. The Control Room unlocks. The Pilot's world awaits.
            </p>
            <button
              onClick={() => router.push("/chapter/chapter2")}
              className="px-6 py-3 rounded-xl border border-[#d4af37] text-[#d4af37] font-semibold hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-colors shrink-0"
            >
              Continue to Chapter 2
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
