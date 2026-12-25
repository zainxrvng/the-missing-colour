"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";
import Link from "next/link";

function Mochi({ bounce }: { bounce?: boolean }) {
  return (
    <motion.div
      animate={bounce ? { y: [0, -10, 0] } : { y: 0 }}
      transition={bounce ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : undefined}
      className="flex flex-col items-center justify-center gap-1 shrink-0"
    >
      <div className="relative">
        <div className="w-16 h-14 bg-white rounded-[50%_50%_40%_40%_/60%_60%_40%_40%] border-4 border-[#e1bee7] shadow-[0_4px_0_#ffe6f2] relative" />
        <div className="absolute top-[-8px] left-4 w-6 h-10 bg-white border-4 border-[#e1bee7] rounded-[40%_60%_30%_70%_/60%_40%_60%_40%] -rotate-[20deg]" />
        <div className="absolute top-[-8px] right-4 w-6 h-10 bg-white border-4 border-[#e1bee7] rounded-[40%_60%_30%_70%_/60%_40%_60%_40%] rotate-[20deg]" />
        <div className="absolute top-8 left-6 w-2 h-2 rounded-full bg-[#5a3a5a]" />
        <div className="absolute top-8 right-6 w-2 h-2 rounded-full bg-[#5a3a5a]" />
        <div className="absolute top-[12px] left-1/2 -translate-x-1/2 w-6 h-4 bg-[#fff9c4] rounded-full border-2 border-[#ffe082]" />
      </div>
      <span className="text-[10px] font-bold text-[#5a3a5a] uppercase tracking-widest shrink-0">Mochi</span>
    </motion.div>
  );
}

export default function Home() {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setBounce((b) => !b), 3000);
    return () => clearInterval(t);
  }, []);

  const hasSavedProgress =
    Object.keys(state.playerNames).length > 0 ||
    Object.keys(state.solvedPuzzles).length > 0;

  return (
    <div className="min-h-screen w-full theme-bg text-foreground flex flex-col items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-20" style={{
          backgroundImage:
            "radial-gradient(2px 2px at 15% 25%, #fff9c4, transparent), radial-gradient(2px 2px at 60% 15%, #bbdefb, transparent), radial-gradient(2px 2px at 85% 70%, #ffd1dc, transparent), radial-gradient(2px 2px at 35% 85%, #c8e6c9, transparent)",
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px, 220px 220px, 200px 200px, 260px 260px",
        }} />
        <div className="absolute top-0 left-0 w-full h-full opacity-30" style={{
          backgroundImage:
            "radial-gradient(1px 1px at 20% 30%, #d4af37, transparent), radial-gradient(1px 1px at 50% 50%, #ffffff, transparent)",
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px, 260px 260px",
        }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-[600px] mx-auto text-center relative z-10 w-full overflow-x-auto"
      >
        <Mochi bounce={bounce} />

        <h1 className="text-5xl md:text-7xl font-extrabold mb-2 tracking-tighter">
          <span className="block text-theme-accent">The Missing</span>
          <span className="block text-theme-highlight">Colour</span>
        </h1>
        <p className="text-lg md:text-xl text-theme-highlight/90 mb-10 max-w-md mx-auto leading-relaxed truncate-2">
          A three-player mystery gift game. Play together on one shared screen.
          Restore the colour to the Aurora Station.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/prologue"
            onClick={() => actions.resetGame()}
            className="group relative px-8 py-4 bg-theme-accent text-white rounded-[50px] font-bold text-lg hover:scale-105 transition-all duration-300 border-2 border-theme-highlight shadow-lg shrink-0"
            style={{
              boxShadow: "0 0 30px rgba(255,255,255,0.2)",
            }}
          >
            <span className="absolute inset-0 group-hover:opacity-0 opacity-0 transition-opacity rounded-[50px]">
              New Game
            </span>
            <span className="relative z-10">New Game</span>
          </Link>

          {hasSavedProgress && (
            <Link
              href="/prologue"
              className="px-8 py-4 rounded-[50px] font-bold text-lg border-2 border-theme-highlight text-theme-highlight hover:bg-theme-highlight hover:text-theme-bg transition-all duration-300 shrink-0"
            >
              Continue
            </Link>
          )}
        </div>

        <div className="mt-12 p-8 rounded-[32px] theme-surface border border-theme-accent/30 backdrop-blur-sm overflow-x-auto">
          <h2 className="text-xl font-bold mb-4 text-theme-accent shrink-0">How to play</h2>
          <ul className="text-left text-theme-highlight/90 space-y-3 max-w-md mx-auto">
            <li className="flex items-start gap-3 truncate-2">
              <span className="text-theme-accent shrink-0">•</span>
              <span>One shared screen — gather around a single device.</span>
            </li>
            <li className="flex items-start gap-3 truncate-2">
              <span className="text-theme-accent shrink-0">•</span>
              <span>Every puzzle needs at least two players talking.</span>
            </li>
            <li className="flex items-start gap-3 truncate-2">
              <span className="text-theme-accent shrink-0">•</span>
              <span>No timers, no failure — wrong answers get a gentle nudge.</span>
            </li>
            <li className="flex items-start gap-3 truncate-2">
              <span className="text-theme-accent shrink-0">•</span>
              <span>Progress saves automatically.</span>
            </li>
          </ul>
        </div>

        <div className="mt-8 text-sm text-theme-accent/70 flex items-center gap-2 shrink-0 overflow-x-auto">
          <span className="w-3 h-3 rounded-full theme-accent animate-pulse shrink-0" />
          Current theme: <span className="capitalize font-medium">{theme}</span>
        </div>
      </motion.div>
    </div>
  );
}
