"use client";

import { useTheme } from "@/components/ThemeProvider";
import { motion } from "framer-motion";

/**
 * TurnPrompt: a small banner that tells the group which player(s) should
 * take the lead on the current puzzle, so people talk to each other.
 * Example: "This one needs the Astronomer to read and the Artist to look."
 */
export interface TurnPromptProps {
  message: string;
  leadPlayer?: "astronomer" | "pilot" | "artist";
  dismissible?: boolean;
  onDismiss?: () => void;
}

export function TurnPrompt({
  message,
  leadPlayer,
  dismissible = false,
  onDismiss,
}: TurnPromptProps) {
  const { theme } = useTheme();

  const accent =
    theme === "astronomer" ? "#d4af37" : theme === "pilot" ? "#ff6600" : "#ffd1dc";

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className={`flex items-center gap-3 rounded-xl px-4 py-3 border shadow-lg
        ${leadPlayer === "astronomer" ? "border-d4af37/50 bg-[#1a0f0f]/60" : leadPlayer === "pilot" ? "border-ff6600/50 bg-[#1a0033]/60" : "border-ffd1dc/50 bg-[#fff0f5]/60"}`}
      style={{ borderColor: accent }}
    >
      <div
        className="w-2 h-2 rounded-full animate-pulse"
        style={{ backgroundColor: accent }}
      />
      <span
        className={`text-sm font-medium leading-relaxed ${leadPlayer === "astronomer" ? "text-theme-highlight" : theme === "pilot" ? "text-[#ff6600]" : "text-[#5a3a5a]"}`}
      >
        {message}
      </span>

      {dismissible && onDismiss && (
        <button
          onClick={onDismiss}
          className="ml-auto p-1 hover:opacity-70 transition-opacity"
          aria-label="Dismiss prompt"
        >
          <span className="text-theme-highlight/60">✕</span>
        </button>
      )}
    </motion.div>
  );
}
