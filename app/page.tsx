"use client";

import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const { state, actions } = useGameState();
  const { theme } = useTheme();

  const hasSavedProgress =
    Object.keys(state.playerNames).length > 0 ||
    Object.keys(state.solvedPuzzles).length > 0;

  const handleNewGame = () => {
    actions.resetGame();
  };

  return (
    <div className="min-h-screen w-full theme-bg text-foreground px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          The Missing Colour
        </h1>
        <p className="text-lg md:text-xl text-theme-highlight mb-10 max-w-2xl mx-auto leading-relaxed">
          A three-player mystery game. Play together on one shared screen.
          Restore the colour to the Aurora Station.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/prologue"
            onClick={handleNewGame}
            className="group relative px-8 py-4 bg-theme-accent text-white rounded-full font-semibold text-lg hover:scale-105 transition-transform duration-200 border-2 border-theme-highlight"
          >
            <span className="absolute inset-0 group-hover:opacity-0 opacity-0 transition-opacity">
              New Game
            </span>
            <span className="relative z-10">New Game</span>
          </Link>

          {hasSavedProgress && (
            <Link
              href="/prologue"
              className="px-8 py-4 rounded-full font-semibold text-lg border-2 border-theme-highlight text-theme-highlight hover:bg-theme-highlight hover:text-theme-bg transition-colors"
            >
              Continue
            </Link>
          )}
        </div>

        <div className="mt-12 p-6 rounded-xl theme-surface border border-theme-accent/30">
          <h2 className="text-xl font-semibold mb-4 text-theme-accent">How to play</h2>
          <ul className="text-left text-theme-highlight space-y-3 max-w-xl mx-auto">
            <li className="flex items-start gap-3">
              <span className="text-theme-accent">•</span>
              <span>One shared screen — gather around a single device.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-theme-accent">•</span>
              <span>Every puzzle needs at least two players talking.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-theme-accent">•</span>
              <span>No timers, no failure — wrong answers get a gentle nudge.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-theme-accent">•</span>
              <span>Progress saves automatically.</span>
            </li>
          </ul>
        </div>

        <div className="mt-8 text-sm text-theme-accent/70">
          Current theme: <span className="capitalize font-medium">{theme}</span>
        </div>
      </motion.div>
    </div>
  );
}
