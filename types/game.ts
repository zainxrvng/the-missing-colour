export type PlayerId = "astronomer" | "pilot" | "artist";
export type ThemeId = "station" | "astronomer" | "pilot" | "artist";
export type ChapterId =
  | "prologue"
  | "chapter1"
  | "chapter2"
  | "chapter3"
  | "chapter4"
  | "finale";

export interface Player {
  id: PlayerId;
  name: string;
  role: string;
  badge: string;
  theme: ThemeId;
  tastes?: string[];
}

export interface PuzzleAnswer {
  puzzleId: string;
  answer: string | string[];
}

export interface HintLevel {
  level: 1 | 2 | 3;
  text: string;
}
