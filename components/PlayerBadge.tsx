"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";
import type { PlayerId } from "@/types/game";

const BADGE_ICONS: Record<PlayerId, string> = {
  astronomer: "🔭",
  pilot: "🔧✦",
  artist: "🖌️🌈",
};

const BADGE_LABELS: Record<PlayerId, string> = {
  astronomer: "Astronomer",
  pilot: "Pilot",
  artist: "Artist",
};

/**
 * PlayerBadge: each player's icon and name. Supports a press-and-hold
 * interaction used in the finale hold-together moment.
 */
export interface PlayerBadgeProps {
  playerId: PlayerId;
  name?: string;
  onHoldComplete?: () => void;
  holdMs?: number;
  size?: "sm" | "md" | "lg";
}

export function PlayerBadge({
  playerId,
  name,
  onHoldComplete,
  holdMs = 2000,
  size = "md",
}: PlayerBadgeProps) {
  const { theme } = useTheme();
  const { state } = useGameState();
  const [held, setHeld] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const playerName = name ?? state.playerNames[playerId] ?? BADGE_LABELS[playerId];
  const isUnlocked = state.badgesUnlocked.includes(playerId);

  const sizeConfig: Record<string, { w: string; h: string; text: string; icon: string }> = {
    sm: { w: "w-14", h: "h-14", text: "text-xs", icon: "text-xs" },
    md: { w: "w-20", h: "h-20", text: "text-sm", icon: "text-sm" },
    lg: { w: "w-28", h: "h-28", text: "text-base", icon: "text-lg" },
  };
  const s = sizeConfig[size];

  const startHold = () => {
    setHeld(true);
    setHoldProgress(0);
    timerRef.current = setInterval(() => {
      setHoldProgress((p) => {
        if (p >= 100) {
          if (timerRef.current) clearInterval(timerRef.current);
          onHoldComplete?.();
          return 100;
        }
        return p + 10;
      });
    }, holdMs / 10);
  };

  const endHold = () => {
    setHeld(false);
    setHoldProgress(0);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const themeColor =
    theme === "astronomer"
      ? "#d4af37"
      : theme === "pilot"
        ? "#ff6600"
        : theme === "artist"
          ? "#ffd1dc"
          : "#999999";

  return (
    <motion.div
      whileTap={{ scale: 0.95 }}
      onPointerDown={startHold}
      onPointerUp={endHold}
      onPointerLeave={endHold}
      className={`relative flex flex-col items-center justify-center gap-2 cursor-pointer ${
        isUnlocked ? "" : "opacity-50 grayscale"
      }`}
      style={{
        width: s.w,
        height: s.h,
      }}
    >
      <div
        className="relative flex items-center justify-center w-full h-full rounded-full shadow-xl overflow-hidden"
        style={{
          backgroundColor: "rgba(255,255,255,0.1)",
          border: `2px solid ${themeColor}`,
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(${themeColor} ${holdProgress}%, rgba(255,255,255,0.15) ${holdProgress}%)`,
            transition: "background 0.1s linear",
            opacity: held ? 1 : 0,
          }}
        />
        <span className={`relative z-10 ${s.icon}`}>{BADGE_ICONS[playerId]}</span>
      </div>

      {isUnlocked && playerName && (
        <span
          className={`text-xs font-bold uppercase tracking-wider whitespace-nowrap ${theme === "artist" ? "text-[#5a3a5a]" : "text-theme-highlight"}`}
        >
          {playerName}
        </span>
      )}

      {!isUnlocked && (
        <span className="text-[10px] text-theme-highlight/60 uppercase tracking-wider">
          locked
        </span>
      )}
    </motion.div>
  );
}
