"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * PuzzleShell: the shared container for every puzzle.
 *
 * Provides:
 * - title + story text
 * - puzzle area (children)
 * - hint button with 3 gentle levels (nudge -> who should speak up -> nearly the answer)
 * - answer input with case-insensitive, trimmed checking + alternative spellings
 * - gentle in-character feedback on wrong answers (never punishing)
 * - celebrate every solve with a short animation in the active theme
 *
 * Props:
 * - puzzleId: unique id used for save state
 * - title: puzzle title
 * - story: story text shown above the puzzle
 * - answers: accepted answers (string or array; checked case-insensitively, trimmed)
 * - hints: 3 hint levels [{level:1,text}, {level:2,text}, {level:3,text}]
 * - onSolve: optional callback when solved
 * - children: the puzzle interactive area
 */
export interface PuzzleShellProps {
  puzzleId: string;
  title: string;
  story?: string;
  answers: string | string[];
  hints: Array<{ level: 1 | 2 | 3; text: string }>;
  onSolve?: () => void;
  children: React.ReactNode;
}

export function PuzzleShell({
  puzzleId,
  title,
  story,
  answers,
  hints,
  onSolve,
  children,
}: PuzzleShellProps) {
  const { theme } = useTheme();
  const { state, actions } = useGameState();

  const [hintLevel, setHintLevel] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);
  const [showAnswerInput, setShowAnswerInput] = useState(false);

  const isSolved = !!state.solvedPuzzles[puzzleId];
  const acceptedAnswers = Array.isArray(answers) ? answers : [answers];

  const checkAnswer = (val: string) => {
    const normalized = val.trim().toLowerCase();
    const match = acceptedAnswers.some((a) => a.trim().toLowerCase() === normalized);
    if (match) {
      setFeedback({ type: "correct", text: "That's it." });
      setShowAnswerInput(false);
      if (!isSolved) {
        actions.solvePuzzle(puzzleId);
        onSolve?.();
      }
    } else {
      setFeedback({ type: "wrong", text: wrongNudge() });
      setAnswer("");
    }
  };

  const wrongNudge = (): string => {
    const nudges: Record<string, string> = {
      astronomer: "The stars don't align that way. Look again.",
      pilot: "SYNC RATE DROPPING. Try another angle.",
      artist: "Hmm, not quite. Take another look at the details.",
      station: "Not quite right. Have another go.",
    };
    return nudges[theme] ?? nudges.station;
  };

  const hintText = hints.find((h) => h.level === hintLevel);

  const themeAccent =
    theme === "astronomer" ? "#d4af37" : theme === "pilot" ? "#ff6600" : "#ffd1dc";

  if (isSolved) {
    return (
      <div className="flex flex-col gap-4 py-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl border border-theme-accent/30 bg-theme-surface/50"
        >
          <span className="text-theme-accent text-lg">✓</span>
          <div>
            <h3 className="font-bold text-theme-accent">{title}</h3>
            <p className="text-sm text-theme-highlight/80">Solved — colour returns.</p>
          </div>
        </motion.div>
        {children}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 py-6">
      {/* Title */}
      <h2 className="text-2xl font-bold text-theme-accent tracking-tight">
        {title}
      </h2>

      {/* Story text */}
      {story && (
        <p className="text-theme-highlight/90 leading-relaxed max-w-2xl">
          {story}
        </p>
      )}

      {/* Turn guidance hinted via the puzzle's own story; shell keeps it simple */}
      {showAnswerInput ? (
        <div className="flex flex-col gap-3">
          <div className="relative">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && checkAnswer(answer)}
              className="w-full px-4 py-3 rounded-xl border border-theme-accent/50 bg-theme-surface text-theme-highlight focus:outline-none focus:ring-2 focus:ring-theme-accent placeholder-theme-accent/40"
              placeholder="Type your answer..."
              autoFocus
            />
            <button
              onClick={() => checkAnswer(answer)}
              className="absolute right-2 top-2 px-3 py-1.5 rounded-lg border border-theme-accent text-theme-accent font-semibold text-xs hover:bg-theme-accent hover:text-white transition-colors"
            >
              Go
            </button>
          </div>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`px-4 py-3 rounded-xl text-sm font-medium ${
                feedback.type === "correct"
                  ? "bg-[#1a4a1a] border border-[#4caf50]/50 text-[#81c784]"
                  : "bg-[#4a1a1a] border border-[#f44336]/50 text-[#e57373]"
              }`}
            >
              {feedback.text}
            </motion.div>
          )}
          <button
            onClick={() => setShowAnswerInput(false)}
            className="text-xs text-theme-accent/70 underline underline-offset-4 hover:text-theme-accent"
          >
            Cancel
          </button>
        </div>
      ) : (
        <>
          {/* Hint button */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                if (hintLevel < hints.length) {
                  setHintLevel(hintLevel + 1);
                  actions.useHint(puzzleId);
                } else {
                  setShowAnswerInput(true);
                }
              }}
              className="flex-1 px-4 py-3 rounded-xl border border-theme-accent/50 bg-theme-surface/50 text-theme-accent font-semibold text-sm hover:bg-theme-accent hover:text-white transition-colors"
            >
              {hintLevel >= hints.length
                ? "Enter answer"
                : `Hint ${hintLevel + 1}`}
            </button>
          </div>

          {/* Hint reveal (AnimatePresence so it mounts/unmounts cleanly) */}
          <AnimatePresence>
            {hintLevel > 0 && hintText && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 px-4 py-3 rounded-xl border border-theme-accent/40 bg-theme-surface/30"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-theme-accent uppercase tracking-wider">
                    Hint {hintText.level}
                  </span>
                  <span className="text-xs text-theme-accent/60">
                    {hintLevel === 1 ? "A gentle nudge" : hintLevel === 2 ? "Who should speak up" : "Nearly the answer"}
                  </span>
                </div>
                <p className="text-sm text-theme-highlight/90 leading-relaxed">{hintText.text}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {hintLevel >= hints.length && (
            <p className="text-xs text-theme-accent/60 mt-1">
              Keep talking — you have all the pieces between you.
            </p>
          )}

          <div className="mt-4">{children}</div>
        </>
      )}
    </div>
  );
}
