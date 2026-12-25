"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";
import ChapterMap from "@/components/ChapterMap";
import type { PlayerId } from "@/types/game";

const PLAYER_ORDER: PlayerId[] = ["astronomer", "pilot", "artist"];

const PLAYER_WAKE: Record<PlayerId, { theme: string; icon: string; label: string; color: string }> = {
  astronomer: { theme: "astronomer", icon: "🔭", label: "telescope", color: "#d4af37" },
  pilot: { theme: "pilot", icon: "🔧✦", label: "wrench-and-wings", color: "#ff6600" },
  artist: { theme: "artist", icon: "🖌️🌈", label: "paintbrush-with-rainbow", color: "#ffd1dc" },
};

/**
 * TwinklingStar: A fancy, multi-layered star that pulses and twinkles
 * in the black screen before the "Is anyone there?" text appears.
 */
function TwinklingStar({ onClick }: { onClick: () => void }) {
  return (
    <motion.div
      onClick={onClick}
      style={{ cursor: "pointer" }}
      className="relative shrink-0 overflow-x-auto"
    >
      {/* Outer glow */}
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full bg-[#d4af37] blur-[12px] shrink-0"
        style={{ opacity: 0.5 }}
      />
      {/* Middle ring */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full border-2 border-[#d4af37]/50 shrink-0"
      />
      {/* Core star */}
      <motion.div
        whileHover={{ scale: 1.3 }}
        whileTap={{ scale: 0.9 }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-[#d4af37] shadow-[0_0_30px_rgba(212,175,55,0.8)] shrink-0"
      >
        <span className="text-3xl font-bold text-white">★</span>
      </motion.div>

      {/* Sparkle particles around the star */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <motion.div
          key={angle}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            x: [0, Math.cos((angle * Math.PI) / 180) * 24, 0],
            y: [0, Math.sin((angle * Math.PI) / 180) * 24, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: (angle % 90) / 90,
          }}
          className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-white shrink-0"
        />
      ))}
    </motion.div>
  );
}

export default function Prologue() {
  const { actions, state } = useGameState();
  const { setTheme, theme } = useTheme();

  const [step, setStep] = useState<"black" | "voice" | "wake" | "names" | "anchor" | "map">("black");
  const [wakeIndex, setWakeIndex] = useState(0);
  const [nameIndex, setNameIndex] = useState(0);
  const [currentName, setCurrentName] = useState("");
  const [names, setNames] = useState<Record<PlayerId, string>>({
    astronomer: "",
    pilot: "",
    artist: "",
  });

  const currentPlayer = PLAYER_ORDER[wakeIndex];
  const namingPlayer = PLAYER_ORDER[nameIndex];

  // Auto-advance: black screen -> voice after pause
  useEffect(() => {
    if (step === "black") {
      const t = setTimeout(() => setStep("voice"), 2000);
      return () => clearTimeout(t);
    }
  }, [step]);

  // Auto-advance: voice -> wake after pause
  useEffect(() => {
    if (step === "voice") {
      const t = setTimeout(() => setStep("wake"), 2500);
      return () => clearTimeout(t);
    }
  }, [step]);

  // Shift theme to waking player's world
  useEffect(() => {
    if (step === "wake" && currentPlayer) {
      setTheme(currentPlayer);
    }
  }, [step, currentPlayer, setTheme]);

  // When all three have woken, auto-start name entry
  useEffect(() => {
    if (step === "wake" && wakeIndex >= PLAYER_ORDER.length) {
      setStep("names");
      setNameIndex(0);
    }
  }, [step, wakeIndex]);

  // When all names entered, go to anchor
  useEffect(() => {
    if (step === "names" && Object.values(names).every(Boolean)) {
      const t = setTimeout(() => setStep("anchor"), 1000);
      return () => clearTimeout(t);
    }
  }, [step, names]);

  const handleWakeTap = () => {
    actions.unlockBadge(currentPlayer as PlayerId);
    setWakeIndex((prev) => prev + 1);
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = currentName.trim();
    if (!trimmed) return;
    const next = { ...names, [namingPlayer]: trimmed };
    setNames(next);
    actions.setPlayerName(namingPlayer, trimmed);
    setCurrentName("");

    if (nameIndex >= PLAYER_ORDER.length - 1) {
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
    <div className="min-h-screen w-full theme-bg text-theme-highlight flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Background atmosphere - subtle stars and embers always present */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-60" style={{
        backgroundImage:
          "radial-gradient(1px 1px at 20% 30%, rgba(212,175,55,0.6), transparent), " +
          "radial-gradient(1px 1px at 50% 50%, rgba(255,255,255,0.4), transparent), " +
          "radial-gradient(1px 1px at 80% 70%, rgba(139,0,0,0.4), transparent), " +
          "radial-gradient(1px 1px at 30% 80%, rgba(212,175,55,0.5), transparent), " +
          "radial-gradient(1px 1px at 70% 20%, rgba(255,255,255,0.3), transparent)",
        backgroundRepeat: "repeat",
        backgroundSize: "150px 150px, 200px 200px, 180px 180px, 220px 220px, 160px 160px",
      }} />

      {/* Black screen + voice: fancy star */}
      {(step === "black" || step === "voice") && (
        <div className="relative z-10 flex flex-col items-center justify-center h-full">
          <TwinklingStar onClick={() => {
            if (step === "black") setStep("voice");
          }} />
          {step === "voice" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="mt-8 text-center shrink-0 overflow-x-auto"
            >
              <h1 className="text-4xl md:text-6xl font-bold text-[#d4af37] mb-2 tracking-tight truncate-2">
                "Is anyone there?"
              </h1>
              <p className="text-theme-highlight/70 text-sm uppercase tracking-widest truncate-2">
                A single gold star blinks in the dark.
              </p>
            </motion.div>
          )}
        </div>
      )}

      {/* Wake-up sequence: each player taps their badge */}
      <AnimatePresence>
        {step === "wake" && currentPlayer && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="z-10 flex flex-col items-center justify-center gap-6 max-w-[520px] w-full px-4 text-center overflow-x-auto"
          >
            <div className="text-theme-accent/80 text-xs font-bold uppercase tracking-widest mb-1 shrink-0 truncate-2">
              Player {wakeIndex + 1} of 3 — wake up
            </div>

            {/* Badge with atmospheric background */}
            <div className="relative shrink-0 overflow-x-auto">
              {/* Atmospheric background behind badge */}
              <div className="absolute inset-0 opacity-40 pointer-events-none" style={{
                backgroundImage:
                  "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15), transparent 40%), " +
                  "radial-gradient(circle at 70% 70%, rgba(255,255,255,0.1), transparent 40%)",
              }} />
              
              <div
                onClick={handleWakeTap}
                className="relative z-10 flex flex-col items-center justify-center gap-2 cursor-pointer group"
              >
                <div className="relative flex items-center justify-center w-24 h-24 rounded-full shadow-2xl overflow-hidden group" style={{
                  backgroundColor: "rgba(0,0,0,0.4)",
                  border: `4px solid ${PLAYER_WAKE[currentPlayer].color}`,
                  boxShadow: `0 0 40px ${PLAYER_WAKE[currentPlayer].color}`,
                }}>
                  {/* Badge glow ring */}
                  <motion.div
                    whileHover={{ opacity: 1 }}
                    whileTap={{ opacity: 0.5 }}
                    className="absolute inset-0 rounded-full border-4 border-white/20 shrink-0"
                    style={{ opacity: 0 }}
                  />
                  <span className="relative z-10 text-3xl shrink-0">{PLAYER_WAKE[currentPlayer].icon}</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-theme-accent/90 shrink-0 truncate-2">
                  {currentPlayer === "astronomer" ? "Astronomer" : currentPlayer === "pilot" ? "Pilot" : "Artist"}
                </span>
              </div>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest opacity-80 shrink-0 truncate-2">
                {PLAYER_WAKE[currentPlayer].label} badge
              </div>
            </div>

            <p className="text-theme-highlight/90 text-sm leading-relaxed max-w-md shrink-0 truncate-2">
              {currentPlayer === "astronomer"
                ? "Ink and embers. The Astronomer's world stirs."
                : currentPlayer === "pilot"
                  ? "Control room booting. The Pilot's world hums."
                  : "Pastel sparkles. The Artist's world brightens."}
            </p>

            <div className="w-full h-1.5 bg-theme-surface/30 rounded-full overflow-hidden shrink-0 mt-2">
              <div className="h-full bg-gradient-to-r from-[#8b0000] via-[#ff6600] to-[#ffd1dc]" style={{ width: `${progress}%` }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Name entry */}
      <AnimatePresence>
        {step === "names" && namingPlayer && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="z-10 flex flex-col items-center justify-center gap-4 max-w-[420px] w-full px-4 text-center overflow-x-auto"
          >
            <p className="text-theme-accent/80 text-xs font-bold uppercase tracking-widest mb-1 shrink-0 truncate-2">
              What shall we call you, {PLAYER_WAKE[namingPlayer].label}?
            </p>
            <form onSubmit={handleNameSubmit} className="flex flex-col items-center gap-3 shrink-0 overflow-x-auto w-full max-w-xs">
              <input
                autoFocus
                value={currentName}
                onChange={(e) => setCurrentName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-theme-accent/50 bg-theme-surface text-theme-highlight focus:outline-none focus:ring-2 focus:ring-theme-accent text-center placeholder-theme-accent/40"
                placeholder="Your name"
              />
              <button
                className="px-6 py-2 rounded-xl border border-theme-accent text-theme-accent font-semibold hover:bg-theme-accent hover:text-theme-bg transition-colors shrink-0 w-full sm:w-auto"
              >
                Save
              </button>
            </form>
            <p className="text-theme-highlight/60 text-[10px] uppercase tracking-widest shrink-0 truncate-2">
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
            className="z-10 flex flex-col items-center justify-center gap-4 max-w-[520px] w-full px-4 text-center overflow-x-auto"
          >
            <div className="w-20 h-20 rounded-full border-2 border-theme-accent flex items-center justify-center mx-auto mb-6 animate-pulse shrink-0 shadow-[0_0_30px_rgba(212,175,55,0.4)]">
              <span className="text-3xl">{theme === "astronomer" ? "★" : theme === "pilot" ? "⚡" : "🌈"}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-theme-accent leading-tight truncate-2">
              "The dark is not so scary when you are all in it together."
            </h2>
            <p className="text-theme-highlight/80 text-sm truncate-2">
              You sat together in the dark when the lights went out. You will sit together again.
            </p>
            <button
              onClick={handleAnchorDone}
              className="px-6 py-3 rounded-xl border border-theme-accent text-theme-accent font-semibold hover:bg-theme-accent hover:text-theme-bg transition-colors shrink-0"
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
            className="z-0 w-full min-h-screen theme-bg overflow-x-auto"
          >
            <div className="flex flex-col items-center justify-center min-h-screen px-4 overflow-x-auto">
              <p className="text-theme-accent/60 text-xs font-bold uppercase tracking-widest mb-8 shrink-0 truncate-2">
                Aurora Station — colour level 0%
              </p>
              <ChapterMap />
              <div className="mt-8 text-theme-highlight/60 text-sm truncate-2">
                The Star Chart is lit. The other rooms wait in the dark.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
