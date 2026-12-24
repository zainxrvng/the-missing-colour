"use client";

import { motion } from "framer-motion";

export interface ThemePreviewProps {
  id: "astronomer" | "pilot" | "artist" | "station";
  title: string;
  subtitle: string;
  tone: string;
  exampleText: string;
  palette: string[];
}

/**
 * A theme preview card that applies its own visual identity via inline styles.
 * Used in the /themes demo so all four worlds can be shown side by side.
 */
export function ThemePreview({
  id,
  title,
  subtitle,
  tone,
  exampleText,
  palette,
}: ThemePreviewProps) {
  return (
    <div
      data-theme={id}
      className="theme-preview p-6 rounded-2xl border-2 min-h-[420px] flex flex-col overflow-hidden relative"
      style={{
        backgroundColor: palette[0],
        color: palette[4],
        borderColor: palette[2],
      }}
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none" />
      <div className="relative z-10 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
            style={{
              backgroundColor: palette[2],
              color: "#ffffff",
            }}
          >
            {id === "astronomer" ? "★" : id === "pilot" ? "⚡" : id === "artist" ? "🌈" : "●"}
          </div>
          <span
            className="text-xl font-bold tracking-tight"
            style={{ color: palette[4] }}
          >
            {title}
          </span>
        </div>

        <h3 className="text-sm font-semibold uppercase tracking-wider mb-2 opacity-80">
          {subtitle}
        </h3>

        <p className="text-theme-highlight mb-6 flex-1 leading-relaxed">
          {exampleText}
        </p>

        <div className="flex gap-2 mb-6">
          {palette.map((color, i) => (
            <div
              key={i}
              className="w-6 h-6 rounded-full border border-white/20 shadow-sm"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        <div
          className="px-4 py-2 rounded-lg font-medium text-sm border"
          style={{
            backgroundColor: "rgba(255,255,255,0.08)",
            borderColor: "rgba(255,255,255,0.2)",
            color: palette[4],
          }}
        >
          {tone}
        </div>
      </div>

      {/* Theme-specific decorative element */}
      {id === "astronomer" && (
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
          <div className="absolute top-1/4 right-1/4 w-20 h-20 rounded-full border border-d4af37/40 animate-pulse" />
          <div className="absolute bottom-1/3 left-1/3 w-12 h-12 rounded-full border border-d4af37/30" />
        </div>
      )}
      {id === "pilot" && (
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-1/3 left-1/4 w-1 h-full border-b border-ff6600/40" />
          <div className="absolute top-1/2 left-1/2 w-1 h-full border-r border-ff6600/40" />
        </div>
      )}
      {id === "artist" && (
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
          <div className="absolute top-1/5 right-1/5 w-8 h-8 rounded-full bg-fff9c4/50 rounded-full animate-bounce" />
          <div className="absolute bottom-1/4 left-1/4 w-6 h-6 rounded-full bg-bbdefb/50 rounded-full" />
        </div>
      )}
    </div>
  );
}
