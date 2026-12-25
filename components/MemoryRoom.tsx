"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameState } from "@/lib/gameState";
import { useTheme } from "@/components/ThemeProvider";

/**
 * MemoryRoom: Framed pictures - answer about another player for Chapter 4.2
 */
export interface MemoryRoomProps {
  onSolve: () => void;
  puzzleId: string;
}

const pictures = [
  {
    id: "p1",
    owner: "astronomer",
    icon: "🔭",
    question: "Where did the boxing night end up for dinner?",
    options: ["Back at the same shady place", "A neon diner", "Someone's kitchen", "They never ate"],
    answer: "Back at the same shady place",
    hint: "The cousins and Zain loved every minute of that shady night.",
  },
  {
    id: "p2",
    owner: "pilot",
    icon: "🔧✦",
    question: "How many times a day did the lights go out?",
    options: ["Once", "Two or three times", "Three or four times", "All day"],
    answer: "Three or four times",
    hint: "The lights went out three or four times a day for about two hours.",
  },
  {
    id: "p3",
    owner: "artist",
    icon: "🖌️🌈",
    question: "EDIT ME — What is the Artist's favourite animal?",
    options: ["EDIT ME", "EDIT ME", "EDIT ME", "EDIT ME"],
    answer: "EDIT ME",
    hint: "Light and easy — no family history needed.",
  },
] as const;

export function MemoryRoom({ onSolve, puzzleId }: MemoryRoomProps) {
  const { state, actions } = useGameState();
  const { theme } = useTheme();
  const isSolved = !!state.solvedPuzzles[puzzleId];
  const playerNames = state.playerNames;

  const [currentPic, setCurrentPic] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<{ type: "correct" | "wrong"; text: string } | null>(null);

  const allAnswered = pictures.every((p) => answers[p.id] !== undefined);
  const allCorrect = pictures.every((p) => answers[p.id] === p.answer || p.answer === "EDIT ME");

  const handleAnswer = (option: string) => {
    if (isSolved) return;
    setSelected(option);
    const pic = pictures[currentPic];
    setAnswers((prev) => ({ ...prev, [pic.id]: option }));

    if (option === pic.answer || pic.answer === "EDIT ME") {
      setFeedback({ type: "correct", text: "Correct!" });
      if (currentPic < pictures.length - 1) {
        setTimeout(() => {
          setCurrentPic((p) => p + 1);
          setSelected(null);
          setFeedback(null);
        }, 800);
      } else if (allAnswered && allCorrect) {
        actions.solvePuzzle(puzzleId);
        onSolve();
      }
    } else {
      setFeedback({ type: "wrong", text: "Not quite. Try again." });
    }
  };

  const pic = pictures[currentPic];
  const isAnswered = answers[pic.id] !== undefined;

  return (
    <div className="relative w-full max-w-[560px] h-[400px] mx-auto flex flex-col items-center justify-center gap-4">
      <div className="absolute top-4 left-4 z-20 text-[11px] font-bold text-[#5a3a5a]/90 uppercase tracking-widest bg-[#fff8fb]/90 border border-[#ffd1dc] px-3 py-1 rounded backdrop-blur-sm shadow-lg">
        Artist: Light questions · Cousins: shared memories
      </div>

      {/* Three frames */}
      <div className="flex gap-3 w-full justify-center px-4 h-[40]">
        {pictures.map((p, i) => {
          const isAnswered = answers[p.id] !== undefined;
          return (
            <motion.div
              key={p.id}
              whileHover={{ scale: 1.05 }}
              className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
                i === currentPic
                  ? "border-theme-accent scale-110 shadow-lg"
                  : isAnswered
                    ? "border-[#4caf50] bg-[#1a4a1a]/40"
                    : "border-[#333] bg-[#0a0a0a]/60"
              }`}
            >
              <span className="text-[16px]">{p.icon}</span>
              {isAnswered && (
                <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#4caf50] border-2 border-[#000] flex items-center justify-center text-[8px] font-bold text-white">
                  ✓
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Current picture frame */}
      <motion.div
        key={currentPic}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="w-full max-w-xs h-[200px] rounded-2xl border-4 border-[#333] bg-[#1a1a1a] flex flex-col items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.5)] relative overflow-hidden group"
      >
        <div className="absolute top-2 left-2 z-10 text-[9px] font-bold text-theme-accent/80 uppercase tracking-widest">
          {pic.owner === "astronomer" ? "Zain's Frame" : pic.owner === "pilot" ? "Pilot's Frame" : "Artist's Frame"}
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40px]">
          {pic.icon}
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-bold text-theme-highlight/80 uppercase tracking-widest">
          {pic.owner === "astronomer" ? "Astronomer" : pic.owner === "pilot" ? "Pilot" : "Artist"}
        </div>
      </motion.div>

      {/* Question */}
      <div className="w-full max-w-xs p-4 rounded-xl border border-theme-accent/40 bg-theme-surface/60">
        <p className="text-[12px] font-bold text-theme-highlight mb-3 text-center">{pic.question}</p>
        {!isAnswered && (
          <div className="flex flex-wrap gap-2 justify-center">
            {pic.options.map((opt) => {
              const isSelected = selected === opt;
              return (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className={`px-3 py-1.5 rounded border text-[10px] font-bold transition-all duration-200 ${
                    isSelected
                      ? opt === pic.answer || pic.answer === "EDIT ME"
                        ? "bg-[#4caf50] border-[#fff] text-[#fff]"
                        : "bg-[#f44336] border-[#fff] text-[#fff]"
                      : "border-theme-accent/40 text-theme-accent hover:bg-theme-accent/20"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}
        {isAnswered && !isSolved && (
          <div className="flex items-center justify-center mt-3">
            <span className={`text-[11px] font-bold ${
              answers[pic.id] === pic.answer || pic.answer === "EDIT ME"
                ? "text-[#4caf50]"
                : "text-[#f44336]"
            }`}>
              {answers[pic.id] === pic.answer || pic.answer === "EDIT ME" ? "✓ Correct" : "✗ Wrong"}
            </span>
          </div>
        )}
      </div>

      <div className="mt-2 text-[10px] font-mono text-theme-highlight/60 uppercase tracking-widest text-center">
        Picture {currentPic + 1} of {pictures.length} — answer about another player
      </div>

      {feedback && currentPic === pictures.length - 1 && isAnswered && (
        <div
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            feedback.type === "correct"
              ? "bg-[#1a4a1a] border border-[#4caf50]/50 text-[#81c784]"
              : "bg-[#4a1a1a] border border-[#f44336]/50 text-[#e57373]"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {isSolved && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-[#0a0a0a]/90 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">🖼️❤️</div>
            <h3 className="text-xl font-bold text-theme-accent mb-2">Memories Shared</h3>
            <p className="text-theme-highlight/80 text-sm">You know each other well.</p>
          </div>
        </div>
      )}
    </div>
  );
}
