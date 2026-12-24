"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * WorldTransition renders a full-screen transition effect when switching
 * between the three player visual worlds:
 *   - Astronomer -> others: ash drifts away
 *   - Pilot -> others: boot-up scanline wipe
 *   - Artist -> others: bubbles float up
 *
 * Used between chapters so each world feels like a completely different game.
 */
export function WorldTransition({
  from,
  to,
  onComplete,
  visible,
}: {
  from: "astronomer" | "pilot" | "artist" | "station";
  to: "astronomer" | "pilot" | "artist" | "station";
  onComplete?: () => void;
  visible: boolean;
}) {
  const [active, setActive] = useState(visible);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Which transition effect to show based on the "from" world
  const effectMap: Record<string, string> = {
    astronomer: "ash",
    pilot: "scanline",
    artist: "bubbles",
    station: "fade",
  };
  const effect = effectMap[from] ?? "fade";

  useEffect(() => {
    setActive(visible);
    if (visible && onComplete) {
      // Ash / bubbles run longer; scanline is shorter
      const duration = effect === "scanline" ? 1200 : 2500;
      timerRef.current = setTimeout(() => {
        onComplete();
      }, duration);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [visible, onComplete, effect]);

  if (!active) return null;

  return (
    <motion.div
      className="world-transition"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {effect === "ash" && (
        <div className="ash-drift" />
      )}
      {effect === "scanline" && (
        <div className="scanline-wipe" />
      )}
      {effect === "bubbles" && (
        <div className="bubbles-float" />
      )}
      {effect === "fade" && (
        <div className="absolute inset-0 bg-black" />
      )}
    </motion.div>
  );
}

export default WorldTransition;
