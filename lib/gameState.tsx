"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { ChapterId, SavedGame } from "@/lib/storage";
import { DEFAULT_GAME, loadGame, saveGame, STORAGE_KEY } from "@/lib/storage";

export interface GameState {
  playerNames: Record<string, string>;
  currentChapter: ChapterId;
  solvedPuzzles: Record<string, boolean>;
  hintsUsed: Record<string, number>;
  colourLevel: number;
  badgesUnlocked: string[];
  completedAt: string | null;
}

export interface GameActions {
  setPlayerName: (playerId: string, name: string) => void;
  solvePuzzle: (puzzleId: string) => void;
  useHint: (puzzleId: string) => void;
  setChapter: (chapter: ChapterId) => void;
  unlockBadge: (playerId: string) => void;
  setColourLevel: (level: number) => void;
  completeGame: () => void;
  resetGame: () => void;
}

const GameStateContext = createContext<{
  state: GameState;
  actions: GameActions;
} | null>(null);

export function GameStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(DEFAULT_GAME);

  useEffect(() => {
    const saved = loadGame();
    setState(saved);
  }, []);

  useEffect(() => {
    saveGame(state as SavedGame);
  }, [state]);

  const setPlayerName = (playerId: string, name: string) => {
    setState((prev) => ({
      ...prev,
      playerNames: { ...prev.playerNames, [playerId]: name },
    }));
  };

  const solvePuzzle = (puzzleId: string) => {
    setState((prev) => ({
      ...prev,
      solvedPuzzles: { ...prev.solvedPuzzles, [puzzleId]: true },
      colourLevel: Math.min(100, prev.colourLevel + 12),
    }));
  };

  const useHint = (puzzleId: string) => {
    setState((prev) => ({
      ...prev,
      hintsUsed: { ...prev.hintsUsed, [puzzleId]: (prev.hintsUsed[puzzleId] || 0) + 1 },
    }));
  };

  const setChapter = (chapter: ChapterId) => {
    setState((prev) => ({ ...prev, currentChapter: chapter }));
  };

  const unlockBadge = (playerId: string) => {
    setState((prev) => ({
      ...prev,
      badgesUnlocked: [...new Set([...prev.badgesUnlocked, playerId])],
    }));
  };

  const setColourLevel = (level: number) => {
    setState((prev) => ({ ...prev, colourLevel: Math.max(0, Math.min(100, level)) }));
  };

  const completeGame = () => {
    setState((prev) => ({ ...prev, completedAt: new Date().toISOString() }));
  };

  const resetGame = () => {
    setState(DEFAULT_GAME);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <GameStateContext.Provider value={{ state, actions: { setPlayerName, solvePuzzle, useHint, setChapter, unlockBadge, setColourLevel, completeGame, resetGame } }}>
      {children}
    </GameStateContext.Provider>
  );
}

export function useGameState() {
  const ctx = useContext(GameStateContext);
  if (!ctx) {
    throw new Error("useGameState must be used within a GameStateProvider");
  }
  return ctx;
}
