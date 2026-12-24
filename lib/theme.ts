export type ThemeId = "station" | "astronomer" | "pilot" | "artist";

export interface Theme {
  id: ThemeId;
  name: string;
  label: string;
  palette: string[];
  tone: string;
}

export const THEMES: Record<ThemeId, Theme> = {
  station: {
    id: "station",
    name: "Station",
    label: "Aurora Station",
    palette: ["#1a1a1a", "#333333", "#666666", "#999999", "#cccccc"],
    tone: "neutral, colourless, awaiting restoration",
  },
  astronomer: {
    id: "astronomer",
    name: "Astronomer",
    label: "The Astronomer",
    palette: ["#0a0a0a", "#2a1a1a", "#4a0a0a", "#8b0000", "#d4af37"],
    tone: "deep ink, embers, gold stars, moody and eerie",
  },
  pilot: {
    id: "pilot",
    name: "Pilot",
    label: "The Pilot",
    palette: ["#1a0033", "#4a004a", "#ff6600", "#00ff4a", "#ffff00"],
    tone: "control room, neon orange and purple, urgent and technical",
  },
  artist: {
    id: "artist",
    name: "Artist",
    label: "The Artist",
    palette: ["#ffd1dc", "#fff9c4", "#bbdefb", "#c8e6c9", "#e1bee7"],
    tone: "pastel, sparkly, warm and playful",
  },
};

export function getTheme(id: ThemeId): Theme {
  return THEMES[id];
}
