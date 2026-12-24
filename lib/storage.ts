import type { Player } from "@/types/game";

export const STORAGE_KEY = "the-missing-colour-game";

export type ChapterId =
  | "prologue"
  | "chapter1"
  | "chapter2"
  | "chapter3"
  | "chapter4"
  | "finale";

export type PuzzleStatus = "unsolved" | "solved" | "hinted";

export interface SavedGame {
  playerNames: Record<string, string>;
  currentChapter: ChapterId;
  solvedPuzzles: Record<string, boolean>;
  hintsUsed: Record<string, number>;
  colourLevel: number;
  badgesUnlocked: string[];
  completedAt: string | null;
}

export const DEFAULT_GAME: SavedGame = {
  playerNames: {},
  currentChapter: "prologue",
  solvedPuzzles: {},
  hintsUsed: {},
  colourLevel: 0,
  badgesUnlocked: [],
  completedAt: null,
};

export function loadGame(): SavedGame {
  if (typeof window === "undefined") return DEFAULT_GAME;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_GAME;
    return { ...DEFAULT_GAME, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_GAME;
  }
}

export function saveGame(game: SavedGame): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(game));
  } catch {
    // localStorage may be disabled; fail silently
  }
}

export function clearGame(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
