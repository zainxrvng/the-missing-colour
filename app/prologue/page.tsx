"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";
import ChapterMap from "@/components/ChapterMap";
import { PlayerBadge } from "@/components/PlayerBadge";
import type { PlayerId } from "@/types/game";

const PLAYER_ORDER: PlayerId[] = ["astronomer", "pilot", "artist"];

const PLAYER_WAKE: Record<PlayerId, { theme: string; icon: string; label: string }> = {
  astronomer: { theme: "astronomer", icon: "🔭", label: "telescope" },
  pilot: { theme: "pilot", icon: "🔧✦", label: "wrench-and-wings" },
  artist: { theme: "artist", icon: "🖌️🌈", label: "paintbrush-with-rainbow" },
};

export default function Prologue() {
  const { actions, state } = useGameState();
  const { setTheme, theme } = useTheme();

  const [step, setStep] = useState<"black" | "voice" | "wake" | "names" | "anchor" | "map">("black");
  const [wakeIndex, setWakeIndex] = useState(0);   // 0..2 during wake taps, 3 when done
  const [nameIndex, setNameIndex] = useState(0);   // 0..2 during name entry
  const [currentName, setCurrentName] = useState("");
  const [names, setNames] = useState<Record<PlayerId, string>>({
    astronomer: "",
    pilot: "",
    artist: "",
  });

  const currentPlayer = PLAYER_ORDER[wakeIndex];
  const namingPlayer = PLAYER_ORDER[nameIndex];

  // Auto-advance: black -> voice
  useEffect(() => {
    if (step === "black") {
      const t = setTimeout(() => setStep("voice"), 1800);
      return () => clearTimeout(t);
    }
  }, [step]);

  // Auto-advance: voice -> wake
  useEffect(() => {
    if (step === "voice") {
      const t = setTimeout(() => setStep("wake"), 2200);
      return () => clearTimeout(t);
    }
  }, [step]);

  // Shift theme to waking player's world
  useEffect(() => {
    if (step === "wake" && currentPlayer) {
      setTheme(currentPlayer);
    }
  }, [step, currentPlayer, setTheme]);

  // Auto-advance: all names entered -> anchor
  useEffect(() => {
    if (step === "names" && Object.values(names).every(Boolean)) {
      const t = setTimeout(() => setStep("anchor"), 800);
      return () => clearTimeout(t);
    }
  }, [step, names]);

  const handleWakeTap = () => {
    actions.unlockBadge(currentPlayer as PlayerId);
    setWakeIndex((prev) => prev + 1);
  };

  // Transition from wake to name entry when all three have woken
  useEffect(() => {
    if (step === "wake" && wakeIndex >= PLAYER_ORDER.length) {
      setStep("names");
      setNameIndex(0);
    }
  }, [step, wakeIndex]);

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = currentName.trim();
    if (!trimmed) return;
    const next = { ...names, [namingPlayer]: trimmed };
    setNames(next);
    actions.setPlayerName(namingPlayer, trimmed);
    setCurrentName("");

    if (nameIndex >= PLAYER_ORDER.length - 1) {
      // All named -> anchor
      setStep("anchor");
    } else {
      setNameIndex((prev) => prev + 1);
    }
  };

  const handleAnchorDone = () => {
    actions.setChapter("chapter1");
    setStep("map");
  };

  const progress = (wakeIndex / 3) * 100;

  return (
    <div className="min-h-screen w-full theme-bg text-theme-highlight flex flex-col items-center justify-center overflow-hidden">
      {/* Blinking gold star — black/voice screen */}
      {(step === "black" || step === "voice") && (
        <div className="relative z-10 flex flex-col items-center justify-center h-full">
          <div
            className="w-12 h-12 bg-[#d4af37] rounded-full shadow-[0_0_25px_rgba(212,175,55,0.8)] animate-pulse"
          />
          <p className="mt-6 text-xs font-bold text-[#d4af37]/60 uppercase tracking-widest">
            {step === "black" ? "✦" : "Is anyone there?"}
          </p>
        </div>
      )}

      {/* Voice text */}
      <AnimatePresence>
        {step === "voice" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="z-10 text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-[#d4af37] mb-2 tracking-tight">
              "Is anyone there?"
            </h1>
            <p className="text-theme-highlight/70 text-sm uppercase tracking-widest">
              A single gold star blinks in the dark.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wake-up sequence */}
      <AnimatePresence>
        {step === "wake" && currentPlayer && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="z-10 flex flex-col items-center justify-center gap-6 max-w-2xl w-full px-6 text-center"
          >
            <div className="text-theme-accent/80 text-xs font-bold uppercase tracking-widest mb-2">
              Player {wakeIndex + 1} of 3 — wake up
            </div>

            <div className="relative">
              <div
                onClick={handleWakeTap}
                className="relative flex flex-col items-center justify-center gap-2 cursor-pointer group"
              >
                <div
                  className="relative flex items-center justify-center w-20 h-20 rounded-full shadow-xl overflow-hidden"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.1)",
                    border: `3px solid ${theme === "astronomer" ? "#d4af37" : theme === "pilot" ? "#ff6600" : "#ffd1dc"}`,
                  }}
                >
                  <span className="relative z-10 text-2xl">{PLAYER_WAKE[currentPlayer].icon}</span>
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-theme-accent/80">
                  {currentPlayer === "astronomer" ? "Astronomer" : currentPlayer === "pilot" ? "Pilot" : "Artist"}
                </span>
              </div>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold uppercase tracking-widest opacity-70">
                {PLAYER_WAKE[currentPlayer].label} badge
              </div>
            </div>

            <p className="text-theme-highlight/90 text-sm leading-relaxed max-w-md">
              {currentPlayer === "astronomer"
                ? "Ink and embers. The Astronomer's world stirs."
                : currentPlayer === "pilot"
                  ? "Control room booting. The Pilot's world hums."
                  : "Pastel sparkles. The Artist's world brightens."}
            </p>

            <div className="w-full h-1 bg-theme-surface/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-theme-accent"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Name entry */}
      <AnimatePresence>
        {step === "names" && namingPlayer && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="z-10 flex flex-col items-center justify-center gap-4 max-w-md w-full px-6 text-center"
          >
            <p className="text-theme-accent/80 text-xs font-bold uppercase tracking-widest">
              What shall we call you, {PLAYER_WAKE[namingPlayer].label}?
            </p>
            <form onSubmit={handleNameSubmit} className="flex flex-col items-center gap-3">
              <input
                autoFocus
                value={currentName}
                onChange={(e) => setCurrentName(e.target.value)}
                className="w-full max-w-xs px-4 py-3 rounded-xl border border-theme-accent/50 bg-theme-surface text-theme-highlight focus:outline-none focus:ring-2 focus:ring-theme-accent text-center"
                placeholder="Your name"
              />
              <button
                className="px-6 py-2 rounded-xl border border-theme-accent text-theme-accent font-semibold hover:bg-theme-accent hover:text-theme-bg transition-colors"
              >
                Save
              </button>
            </form>
            <p className="text-theme-highlight/60 text-[10px] uppercase tracking-widest">
              {Object.values(names).every(Boolean)
                ? "All three names recorded"
                : `Naming ${nameIndex + 1} of 3`}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Anchor line */}
      <AnimatePresence>
        {step === "anchor" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="z-10 flex flex-col items-center justify-center gap-4 max-w-xl w-full px-6 text-center"
          >
            <div className="w-16 h-16 rounded-full border-2 border-theme-accent flex items-center justify-center mx-auto mb-4 animate-pulse">
              <span className="text-3xl">{theme === "astronomer" ? "★" : theme === "pilot" ? "⚡" : "🌈"}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-theme-accent leading-tight">
              "The dark is not so scary when you are all in it together."
            </h2>
            <p className="text-theme-highlight/80 text-sm">
              You sat together in the dark when the lights went out. You will sit together again.
            </p>
            <button
              onClick={handleAnchorDone}
              className="px-6 py-3 rounded-xl border border-theme-accent text-theme-accent font-semibold hover:bg-theme-accent hover:text-theme-bg transition-colors"
            >
              Enter the station
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Map */}
      <AnimatePresence>
        {step === "map" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="z-0 w-full min-h-screen theme-bg"
          >
            <div className="flex flex-col items-center justify-center min-h-screen px-8">
              <p className="text-theme-accent/60 text-xs font-bold uppercase tracking-widest mb-8">
                Aurora Station — colour level 0%
              </p>
              <ChapterMap />
              <div className="mt-8 text-theme-highlight/60 text-sm">
                The Star Chart is lit. The other rooms wait in the dark.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
