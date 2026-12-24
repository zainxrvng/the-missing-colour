"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { ThemeId } from "@/types/game";
import { THEMES, getTheme } from "@/lib/theme";

interface ThemeContextType {
  theme: ThemeId;
  setTheme: (id: ThemeId) => void;
  themeConfig: ReturnType<typeof getTheme>;
  colourLevel: number;
  setColourLevel: (level: number) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({
  children,
  initialTheme = "station",
}: {
  children: ReactNode;
  initialTheme?: ThemeId;
}) {
  const [theme, setTheme] = useState<ThemeId>(initialTheme);
  const [colourLevel, setColourLevel] = useState(0);

  useEffect(() => {
    const config = getTheme(theme);
    const root = document.documentElement;

    // Apply data-theme for CSS variable selection
    root.setAttribute("data-theme", theme);

    // Apply palette as CSS variables
    root.style.setProperty("--theme-bg", config.palette[0]);
    root.style.setProperty("--theme-surface", config.palette[1]);
    root.style.setProperty("--theme-accent", config.palette[2]);
    root.style.setProperty("--theme-accent-dark", config.palette[3]);
    root.style.setProperty("--theme-highlight", config.palette[4]);

    root.style.setProperty("--theme-tone", config.tone);
    root.style.setProperty("--theme-id", theme);

    // Apply colour level as grayscale on the station theme
    const grayscale = theme === "station" ? Math.max(0, 100 - colourLevel) : 0;
    root.style.setProperty("--station-grayscale", `${grayscale}%`);
  }, [theme, colourLevel]);

  const themeConfig = getTheme(theme);

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, themeConfig, colourLevel, setColourLevel }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
