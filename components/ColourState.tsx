"use client";

import { useEffect } from "react";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * ColourState keeps the ThemeProvider's colour level in sync with the
 * persisted game state. As puzzles are solved, colourLevel rises (0-100)
 * and the station's grayscale filter fades, so the station visibly
 * heals from grey to full colour.
 *
 * Renders nothing visible; use the colour level via useColourLevel() if
 * you want to display it somewhere.
 */
export default function ColourState() {
  const { state } = useGameState();
  const { setColourLevel } = useTheme();

  useEffect(() => {
    setColourLevel(state.colourLevel);
  }, [state.colourLevel, setColourLevel]);

  return null;
}

export function useColourLevel() {
  const { state, actions } = useGameState();
  const { setColourLevel } = useTheme();

  const levelForChapter = (chapter: string): number => {
    const levels: Record<string, number> = {
      prologue: 0,
      chapter1: 25, // Midnight Blue
      chapter2: 50, // Neon Orange
      chapter3: 75, // Sunshine Yellow and Rainbow Pink
      chapter4: 90, // Silver Light
      finale: 100,
    };
    return levels[chapter] ?? 0;
  };

  return {
    colourLevel: state.colourLevel,
    setColourLevel: actions.setColourLevel,
    levelForChapter,
  };
}
