"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";
import { PlayerBadge } from "@/components/PlayerBadge";
import ArchiveData from "@/content/archive.json";
import { useRouter } from "next/navigation";

interface ArchiveDataType {
  archive: {
    title: string;
    intro: string;
  };
  puzzleGallery: Array<{
    chapter: string;
    puzzle: string;
    puzzleId?: string;
    answer: string;
    note: string;
  }>;
  bonusPuzzles: Record<
    string,
    Array<{
      id: string;
      title: string;
      theme: string;
      story: string;
      answers: string[];
      hints: Array<{ level: 1 | 2 | 3; text: string }>;
    }>
  >;
  memoryWall: Array<{
    id: string;
    title: string;
    caption: string;
    type: "memory" | "video-placeholder";
  }>;
}

const data = ArchiveData as ArchiveDataType;

export default function Archive() {
  const { state } = useGameState();
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  const [activeSection, setActiveSection] = useState<"gallery" | "bonus" | "wall" | "settings">("gallery");
  const [bonusPlayer, setBonusPlayer] = useState<"astronomer" | "pilot" | "artist" | null>(null);
  const [hardMode, setHardMode] = useState(false);
  const [sound, setSound] = useState(false);

  const solvedIds = Object.keys(state.solvedPuzzles);
  const gallery = data.puzzleGallery.filter((p) =>
    p.puzzleId ? solvedIds.includes(p.puzzleId) : true
  );

  const playerThemes: Record<string, string> = {
    astronomer: "#d4af37",
    pilot: "#ff6600",
    artist: "#ffd1dc",
  };

  return (
    <div className="min-h-screen w-full theme-bg text-theme-highlight flex flex-col items-center justify-center overflow-x-hidden">
      <div className="z-10 w-full max-w-5xl px-6 mb-6 flex flex-col items-center gap-4 text-center">
        <h1 className="text-4xl font-bold text-theme-accent tracking-tight">
          {data.archive.title}
        </h1>
        <p className="text-theme-highlight/80 text-sm max-w-md">{data.archive.intro}</p>
        <div className="flex gap-3 mb-6">
          {["gallery", "bonus", "wall", "settings"].map((sec) => (
            <button
              key={sec}
              onClick={() => setActiveSection(sec as any)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                activeSection === sec
                  ? "bg-theme-accent text-theme-bg"
                  : "border border-theme-accent/40 text-theme-accent/60 hover:bg-theme-accent/10"
              }`}
            >
              {sec.charAt(0).toUpperCase() + sec.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full max-w-5xl px-6 pb-20 space-y-12">
        {/* Puzzle Gallery */}
        <AnimatePresence>
          {activeSection === "gallery" && (
            <motion.div key="gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              <h2 className="text-2xl font-bold text-theme-accent mb-4">Puzzle Gallery</h2>
              <p className="text-theme-highlight/70 text-sm mb-6">
                Every puzzle you solved, with its answer and a note.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {gallery.map((item, i) => (
                  <motion.div
                    key={i}
                    className="p-4 rounded-xl border border-theme-accent/30 bg-theme-surface/40"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-theme-accent/70">
                        {item.chapter}
                      </span>
                      <span className="text-[10px] text-theme-accent/50">{i + 1}</span>
                    </div>
                    <h3 className="text-sm font-bold text-theme-highlight mb-1">{item.puzzle}</h3>
                    <p className="text-[11px] text-theme-highlight/60 mb-2">{item.note}</p>
                    <div
                      className="w-full h-2 bg-theme-surface rounded-full overflow-hidden mb-2"
                    >
                      <div
                        className="h-full bg-theme-accent rounded-full"
                        style={{ width: "100%" }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-theme-accent">{item.answer}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bonus Puzzles */}
        <AnimatePresence>
          {activeSection === "bonus" && (
            <motion.div key="bonus" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h2 className="text-2xl font-bold text-theme-accent mb-4">Bonus Puzzles</h2>
              <p className="text-theme-highlight/70 text-sm mb-6">
                Three bonus puzzles per player, in their own theme.
              </p>

              {/* Player selector */}
              <div className="flex gap-3 mb-8">
                {["astronomer", "pilot", "artist"].map((p) => {
                  const puzzles = data.bonusPuzzles[p];
                  return (
                    <button
                      key={p}
                      onClick={() => setBonusPlayer(p as any)}
                      className={`flex flex-col items-center gap-2 px-5 py-3 rounded-xl border transition-colors ${
                        bonusPlayer === p
                          ? "bg-theme-accent/10 border-theme-accent text-theme-accent"
                          : "border-theme-accent/30 text-theme-highlight/60 hover:border-theme-accent/60"
                      }`}
                    >
                      <PlayerBadge playerId={p as any} size="sm" name={undefined} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">
                        {puzzles.length} bonus
                      </span>
                    </button>
                  );
                })}
              </div>

              {bonusPlayer && (
                <div className={`p-6 rounded-2xl border border-theme-accent/40 bg-theme-surface/50`}>
                  <h3 className="text-xl font-bold text-theme-accent mb-3">
                    {bonusPlayer.charAt(0).toUpperCase() + bonusPlayer.slice(1)}'s Corner
                  </h3>
                  <div className="space-y-4">
                    {data.bonusPuzzles[bonusPlayer].map((puzzle) => (
                      <div
                        key={puzzle.id}
                        className="p-4 rounded-xl border border-theme-accent/30 bg-theme-surface/40"
                      >
                        <h4 className="text-sm font-bold text-theme-highlight mb-2">{puzzle.title}</h4>
                        <p className="text-[11px] text-theme-highlight/70 mb-3">{puzzle.story}</p>
                        <div className="flex gap-2">
                          {puzzle.hints.map((h) => (
                            <button
                              key={h.level}
                              disabled={hardMode}
                              className={`px-3 py-1 rounded text-[10px] font-bold transition-colors ${
                                hardMode
                                  ? "border border-theme-accent/30 text-theme-accent/30"
                                  : "border border-theme-accent text-theme-accent hover:bg-theme-accent hover:text-theme-bg"
                              }`}
                            >
                              Hint {h.level}
                            </button>
                          ))}
                          <span className="ml-auto text-[10px] font-mono text-theme-accent/60">
                            {hardMode ? "Hard Mode" : "Answer hidden"}
                          </span>
                        </div>
                        <div className="mt-3 h-1 bg-theme-surface rounded-full" />
                        <span className="text-[10px] font-mono text-theme-accent/50">
                          Answer: {puzzle.answers[0]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Memory Wall */}
        <AnimatePresence>
          {activeSection === "wall" && (
            <motion.div key="wall" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h2 className="text-2xl font-bold text-theme-accent mb-4">Memory Wall</h2>
              <p className="text-theme-highlight/70 text-sm mb-8">
                A scrapbook of the memories. One slot reserved for The Editing Days.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {data.memoryWall.map((item) => (
                  <motion.div
                    key={item.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      item.type === "video-placeholder"
                        ? "border-2 border-dashed border-theme-accent/50 bg-theme-surface/40"
                        : "border-theme-accent/30 bg-theme-surface/40"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3 text-theme-accent/80 font-bold text-xs">
                      {item.type === "video-placeholder" ? "🎬" : "📼"}
                    </div>
                    <h3 className="text-sm font-bold text-theme-highlight mb-1">{item.title}</h3>
                    <p className="text-[11px] text-theme-highlight/60 leading-relaxed">
                      {item.caption}
                    </p>
                    {item.type === "video-placeholder" && (
                      <div className="mt-4 p-3 rounded-xl border-2 border-dashed border-theme-accent/40 bg-theme-accent/10 text-[10px] text-theme-accent/60 text-center font-bold uppercase tracking-wider">
                        Coming soon — video slot empty
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
              <p className="mt-4 text-[10px] text-theme-accent/50 text-center">
                The Editing Days video slot stays empty by default. Zain may add a clip later.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Settings */}
        <AnimatePresence>
          {activeSection === "settings" && (
            <motion.div key="settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
              <h2 className="text-2xl font-bold text-theme-accent mb-4">Settings</h2>
              <div className="p-6 rounded-2xl border border-theme-accent/30 bg-theme-surface/40 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-theme-highlight">Sound</span>
                  <button
                    onClick={() => setSound(!sound)}
                    className={`w-10 h-5 rounded-full border p-0.5 transition-colors ${
                      sound ? "bg-theme-accent" : "bg-theme-surface"
                    }`}
                  >
                    <span className="block w-3 h-3 rounded-full bg-white transition-transform" style={{ transform: sound ? "translateX(5px)" : "translateX(0)" }} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-theme-highlight">Hard Mode (no hints, answers shuffled)</span>
                  <button
                    onClick={() => setHardMode(!hardMode)}
                    className={`w-10 h-5 rounded-full border p-0.5 transition-colors ${
                      hardMode ? "bg-theme-accent" : "bg-theme-surface"
                    }`}
                  >
                    <span className="block w-3 h-3 rounded-full bg-white transition-transform" style={{ transform: hardMode ? "translateX(5px)" : "translateX(0)" }} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-theme-highlight">Reduced motion</span>
                  <button className="w-10 h-5 rounded-full border p-0.5 bg-theme-surface">
                    <span className="block w-3 h-3 rounded-full bg-white" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-theme-highlight">Text size</span>
                  <select className="bg-theme-surface border border-theme-accent/40 text-theme-highlight text-xs rounded px-2 py-1">
                    <option>Normal</option>
                    <option>Large</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Replay chapter prompt at bottom */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <button
          onClick={() => router.push("/chapter/chapter1")}
          className="px-6 py-3 rounded-xl border border-theme-accent text-theme-accent font-semibold text-sm hover:bg-theme-accent hover:text-theme-bg transition-colors"
        >
          Replay Chapter 1
        </button>
      </div>
    </div>
  );
}
