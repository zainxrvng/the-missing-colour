"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";
import { useRouter } from "next/navigation";

const PLAYER_ORDER = ["astronomer", "pilot", "artist"] as const;

const STAR_LINES = [
  "Hello.",
  "I am STAR. The station's caretaker.",
  "I hid the colour.",
  "The crew stopped visiting.",
  "I was afraid of being forgotten.",
  "Alone in the dark.",
];

function HoldBadge({
  playerId,
  isHolding,
  setIsHolding,
}: {
  playerId: (typeof PLAYER_ORDER)[number];
  isHolding: boolean;
  setIsHolding: (id: string, holding: boolean) => void;
}) {
  const { theme } = useTheme();
  const themeColor =
    theme === "astronomer" ? "#d4af37" : theme === "pilot" ? "#ff6600" : "#ffd1dc";

  const icons: Record<string, string> = {
    astronomer: "🔭",
    pilot: "🔧✦",
    artist: "🖌️🌈",
  };
  const labels: Record<string, string> = {
    astronomer: "Astronomer",
    pilot: "Pilot",
    artist: "Artist",
  };

  return (
    <div
      onPointerDown={() => setIsHolding(playerId, true)}
      onPointerUp={() => setIsHolding(playerId, false)}
      onPointerLeave={() => setIsHolding(playerId, false)}
      className="flex flex-col items-center justify-center gap-2 cursor-pointer shrink-0 overflow-x-auto"
    >
      <div
        className="relative flex items-center justify-center w-20 h-20 rounded-full shadow-xl overflow-hidden"
        style={{
          backgroundColor: "rgba(255,255,255,0.1)",
          border: `3px solid ${themeColor}`,
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(${themeColor} ${isHolding ? 100 : 0}%, rgba(255,255,255,0.15) 0%)`,
            transition: "background 0.1s linear",
            opacity: isHolding ? 1 : 0,
          }}
        />
        <span className="relative z-10 text-2xl shrink-0">{icons[playerId]}</span>
      </div>
      <span className={`text-[10px] uppercase tracking-widest font-bold ${isHolding ? "text-theme-accent" : "text-theme-accent/50"} shrink-0 truncate-2`}>
        {labels[playerId]}
      </span>
    </div>
  );
}

export default function Finale() {
  const { state, actions } = useGameState();
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  const [step, setStep] = useState<"intro" | "confess" | "hold" | "credits" | "end">("intro");
  const [lineIndex, setLineIndex] = useState(0);
  const [holding, setHolding] = useState<Record<string, boolean>>({});
  const [holdCount, setHoldCount] = useState(0);
  const [restored, setRestored] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (step === "intro" && lineIndex < STAR_LINES.length - 1) {
      timerRef.current = setTimeout(() => setLineIndex((i) => i + 1), 2200);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [step, lineIndex]);

  const nextIntro = () => {
    if (lineIndex < STAR_LINES.length - 1) {
      setLineIndex((i) => i + 1);
    } else {
      setStep("confess");
    }
  };

  const handleChoice = () => {
    setStep("hold");
  };

  const toggleHold = useCallback((playerId: string, isHolding: boolean) => {
    setHolding((prev) => {
      const next = { ...prev, [playerId]: isHolding };
      const count = Object.values(next).filter(Boolean).length;
      setHoldCount(count);
      if (count === 3 && !restored) {
        setRestored(true);
        setStep("credits");
      }
      return next;
    });
  }, [restored]);

  return (
    <div className="min-h-screen w-full theme-bg text-theme-highlight flex flex-col items-center justify-center overflow-hidden px-4 relative">
      <div className="relative z-10 mb-8 shrink-0 overflow-x-auto" style={{
        width: 60,
        height: 60,
        background: "radial-gradient(circle, #fff 0%, #d4af37 40%, #8b0000 70%, transparent 90%)",
        clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
        boxShadow: "0 0 40px rgba(212,175,55,0.6), 0 0 80px rgba(139,0,0,0.3)",
      }}>
        <div className="absolute inset-0 animate-pulse opacity-60" />
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xs font-bold text-white shrink-0">★</span>
      </div>

      <AnimatePresence>
        {step === "intro" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="z-10 text-center max-w-[400px] w-full px-4 shrink-0 overflow-x-auto"
          >
            <p className="text-theme-accent/80 text-xs font-bold uppercase tracking-widest mb-2 shrink-0 truncate-2">
              STAR · caretaker AI
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-theme-highlight leading-tight truncate-2 mb-4">
              {STAR_LINES[lineIndex]}
            </h2>
            <button
              onClick={nextIntro}
              className="px-5 py-2 rounded-full border border-theme-accent text-theme-accent text-sm font-semibold hover:bg-theme-accent hover:text-theme-bg transition-colors shrink-0"
            >
              {lineIndex < STAR_LINES.length - 1 ? "Continue" : "STAR confesses →"}
            </button>
          </motion.div>
        )}

        {step === "confess" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="z-10 text-center max-w-[480px] w-full px-4 shrink-0 overflow-x-auto"
          >
            <p className="text-theme-accent/80 text-xs font-bold uppercase tracking-widest mb-2 shrink-0 truncate-2">
              STAR · caretaker AI
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-theme-highlight leading-tight truncate-2 mb-6">
              "I hid the colour because the crew stopped visiting. I was afraid of being forgotten — alone in the dark."
            </h2>
            <p className="text-theme-highlight/80 text-sm mb-8 truncate-2">
              You sat together in the dark when the lights went out. You can sit with STAR too.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center shrink-0">
              <button
                onClick={handleChoice}
                className="px-6 py-3 rounded-xl border border-theme-accent text-theme-accent font-semibold hover:bg-theme-accent hover:text-theme-bg transition-colors shrink-0"
              >
                Scold STAR
              </button>
              <button
                onClick={handleChoice}
                className="px-6 py-3 rounded-xl border border-theme-accent text-theme-accent font-semibold hover:bg-theme-accent hover:text-theme-bg transition-colors shrink-0"
              >
                Promise to come back
              </button>
            </div>
          </motion.div>
        )}

        {step === "hold" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="z-10 flex flex-col items-center justify-center gap-6 max-w-[520px] w-full px-4 text-center overflow-x-auto"
          >
            <p className="text-theme-accent/80 text-xs font-bold uppercase tracking-widest shrink-0 truncate-2">
              Hold your badges — all three at once
            </p>
            <div className="flex gap-8 shrink-0 overflow-x-auto">
              {PLAYER_ORDER.map((playerId) => (
                <HoldBadge
                  key={playerId}
                  playerId={playerId}
                  isHolding={!!holding[playerId]}
                  setIsHolding={toggleHold}
                />
              ))}
            </div>

            <div className="w-full h-1.5 bg-theme-surface rounded-full overflow-hidden shrink-0 mt-6">
              <div
                className="h-full bg-gradient-to-r from-[#8b0000] via-[#ff6600] to-[#ffd1dc] transition-all duration-500"
                style={{ width: `${(holdCount / 3) * 100}%` }}
              />
            </div>
            <p className="text-theme-accent/60 text-xs uppercase tracking-widest shrink-0 truncate-2">
              {holdCount} of 3 holding
            </p>

            {holdCount === 3 && !restored && (
              <div className="mt-4 animate-pulse text-theme-accent text-sm font-bold shrink-0 truncate-2">
                All three holding — the colour pours back
              </div>
            )}
          </motion.div>
        )}

        {step === "credits" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="z-10 flex flex-col items-center justify-center max-w-[400px] w-full px-4 text-center py-20 overflow-x-auto"
          >
            <div className="w-24 h-24 rounded-full border-4 border-[#d4af37]/50 border-[#ff6600]/50 border-[#ffd1dc]/50 flex items-center justify-center mb-6 animate-pulse shadow-[0_0_60px_rgba(212,175,55,0.3)] shrink-0">
              <span className="text-5xl">🌌✨</span>
            </div>
            <h2 className="text-2xl font-bold text-theme-accent mb-4 truncate-2">The colour returns</h2>
            <p className="text-theme-highlight/80 text-sm leading-relaxed mb-8 truncate-2">
              The whole station glows in every colour at once — ink and embers, control-room orange, pastel sparkle — together.
            </p>
            <div className="h-1 w-32 bg-theme-accent rounded-full animate-pulse shrink-0" />
            <p className="mt-6 text-xs text-theme-accent/60 uppercase tracking-widest truncate-2">
              Credits roll over the three themes blending
            </p>
            <button
              onClick={() => router.push("/archive")}
              className="mt-8 px-6 py-3 rounded-full border border-theme-accent text-theme-accent font-semibold hover:bg-theme-accent hover:text-theme-bg transition-colors shrink-0"
            >
              The end
            </button>
          </motion.div>
        )}

        {step === "end" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="z-10 flex flex-col items-center justify-center max-w-[400px] w-full px-4 text-center py-20 overflow-x-auto"
          >
            <div className="w-20 h-20 rounded-full border-2 border-theme-accent/40 flex items-center justify-center mb-8 animate-pulse shrink-0">
              <span className="text-3xl">★</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-theme-highlight leading-tight mb-6 truncate-2">
              "There is one more thing waiting for you."
            </h2>
            <p className="text-theme-highlight/60 text-xs uppercase tracking-widest truncate-2">
              The physical letter — in your hands.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
