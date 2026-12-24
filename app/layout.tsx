import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { GameStateProvider } from "@/lib/gameState";
import ColourState from "@/components/ColourState";
import "./globals.css";
import "./art-direction.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Prompt 1B fonts
const notoSerifJP = {
  variable: "--font-noto-serif-jp",
  // Noto Serif JP weight 900 for Evangelion-style title cards
} as const;

const arimo = {
  variable: "--font-arimo",
  // All-caps compressed Helvetica-style sans for interface
} as const;

const nunito = {
  variable: "--font-nunito",
  // Friendly rounded display font for Artist theme
} as const;

export const metadata: Metadata = {
  title: "The Missing Colour",
  description: "A three-player mystery gift game.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col theme-bg text-foreground">
        <ThemeProvider initialTheme="station">
          <GameStateProvider>
            <ColourState />
            {children}
          </GameStateProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
