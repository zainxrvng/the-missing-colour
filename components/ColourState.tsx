"use client";

import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * ColourState drives the station's gradual colour restoration.
 * The station theme starts greyscale; as puzzles are solved, the
 * grayscale filter reduces until the station is in full colour.
 */
export default function ColourState() {
  const { state } = useGameState();
  const { themeConfig, colourLevel, setColourLevel } = useTheme();

  return null;
}

export function useColourLevel() {
  const { state, actions } = useGameState();
  const { setColourLevel } = useTheme();

  // Sync colourLevel from game state into theme on mount/update
  // (kept minimal; the ThemeProvider handles the CSS variable)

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
