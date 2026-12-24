"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * ChapterMap: the station seen from above with four rooms:
 * Star Chart, Control Room, Gallery, Vault.
 *
 * Locked rooms are greyscale. Unlocked rooms glow in their player's theme.
 * Clicking a lit room navigates to that chapter.
 */
const ROOMS = [
  {
    id: "chapter1" as const,
    label: "Star Chart",
    player: "astronomer" as const,
    color: "#d4af37",
    icon: "★",
  },
  {
    id: "chapter2" as const,
    label: "Control Room",
    player: "pilot" as const,
    color: "#ff6600",
    icon: "⚡",
  },
  {
    id: "chapter3" as const,
    label: "Gallery",
    player: "artist" as const,
    color: "#ffd1dc",
    icon: "🌈",
  },
  {
    id: "chapter4" as const,
    label: "Vault",
    player: "station" as const,
    color: "#999999",
    icon: "🔒",
  },
] as const;

export default function ChapterMap() {
  const { state } = useGameState();
  const { theme } = useTheme();

  const solved = state.solvedPuzzles;
  const isChapterSolved = (id: string) =>
    Object.keys(solved).some((k) => k.startsWith(id));

  const unlocked = (room: (typeof ROOMS)[number]) => {
    if (room.id === "chapter1") return true; // Star Chart lit from Prologue
    if (room.id === "chapter2") return isChapterSolved("chapter1");
    if (room.id === "chapter3") return isChapterSolved("chapter2");
    if (room.id === "chapter4") return isChapterSolved("chapter3");
    return false;
  };

  const current = state.currentChapter;

  return (
    <div className="relative w-full max-w-4xl h-[500px] mx-auto">
      {/* Station base - subtle grid */}
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <div
          className="relative w-full max-w-[600px] h-full max-h-[400px] border-4 border-theme-accent/40 rounded-2xl theme-surface shadow-2xl overflow-hidden group"
          style={{ backgroundColor: "rgba(255,255,255,0.03)" }}
        >
          {/* Center station hub */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div
              className="w-24 h-24 rounded-full border-2 border-theme-accent flex items-center justify-center relative z-10"
              style={{
                backgroundColor: "rgba(0,0,0,0.4)",
                boxShadow: `0 0 30px rgba(255,255,255,0.05)`,
              }}
            >
              <span className="text-4xl">🛰️</span>
            </div>
            <p className="mt-4 text-xs font-bold text-theme-accent/70 uppercase tracking-widest">
              Aurora Station
            </p>
          </div>

          {/* Four rooms in a cross layout */}
          <div className="absolute inset-0 flex items-center justify-center gap-4 p-4">
            {ROOMS.map((room) => {
              const isUnlocked = unlocked(room);
              const isCurrent = current === room.id;
              const done = isChapterSolved(room.id);

              return (
                <motion.div
                  key={room.id}
                  whileHover={isUnlocked ? { scale: 1.05 } : {}}
                  whileTap={isUnlocked ? { scale: 0.95 } : {}}
                  className="relative flex flex-col items-center justify-center gap-2 cursor-pointer group"
                  style={{
                    opacity: isUnlocked ? 1 : 0.45,
                    filter: isUnlocked ? "none" : "grayscale(100%)",
                  }}
                >
                  {isUnlocked ? (
                    <Link
                      href={`/chapter/${room.id}`}
                      className={`w-20 h-20 rounded-full flex items-center justify-center relative z-10 transition-all duration-300 border ${
                        isCurrent
                          ? "border-theme-accent border-2 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                          : done
                            ? "border-theme-accent border-2 bg-theme-accent/10"
                            : "border-theme-accent/30 border"
                      }`}
                      style={{
                        backgroundColor: isCurrent
                          ? "rgba(255,255,255,0.1)"
                          : "rgba(255,255,255,0.05)",
                      }}
                    >
                      <span className="text-2xl">{room.icon}</span>
                      {isUnlocked && (
                        <div
                          className="absolute inset-0 rounded-full animate-pulse opacity-30"
                          style={{
                            backgroundColor: room.color,
                            boxShadow: `0 0 20px ${room.color}`,
                          }}
                        />
                      )}
                    </Link>
                  ) : (
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center relative z-10 transition-all duration-300 border border-theme-accent/30"
                      style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
                    >
                      <span className="text-2xl">{room.icon}</span>
                    </div>
                  )}

                  <span
                    className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      isUnlocked
                        ? "bg-theme-surface border border-theme-accent/30 text-theme-accent"
                        : "bg-[#000]/40 border border-white/10 text-white/40"
                    }`}
                    style={{
                      boxShadow: isUnlocked ? `0 0 12px rgba(255,255,255,0.15)` : "none",
                    }}
                  >
                    {room.label}
                  </span>

                  {done && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#4caf50] text-[10px] text-white flex items-center justify-center border-2 border-black">
                      ✓
                    </span>
                  )}

                  {!isUnlocked && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-black/60 text-[10px] text-white/50 flex items-center justify-center border border-white/20">
                      🔒
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Room status legend */}
      <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-theme-accent/60">
        {ROOMS.map((room) => (
          <span key={room.id} className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-full"
              style={{
                backgroundColor: unlocked(room) ? room.color : "#666",
                boxShadow: unlocked(room) ? `0 0 8px ${room.color}` : "none",
              }}
            />
            {room.label}: {unlocked(room) ? "unlocked" : "locked"}
          </span>
        ))}
      </div>
    </div>
  );
}
