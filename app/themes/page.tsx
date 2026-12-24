import Link from "next/link";
import { ThemePreview } from "@/components/ThemePreview";

const astronomerPalette = ["#0a0a0a", "#120f0f", "#8b0000", "#4a0a0a", "#d4af37"];
const pilotPalette = ["#05001a", "#1a0033", "#ff6600", "#4a004a", "#00ff4a"];
const artistPalette = ["#fff0f5", "#ffe6f2", "#ffd1dc", "#e1bee7", "#fff9c4"];
const stationPalette = ["#0a0a0a", "#1a1a1a", "#666666", "#333333", "#999999"];

export default function Themes() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-2">
              The Three Visual Worlds
            </h1>
            <p className="text-gray-400 text-lg">
              Each player has a fully separate visual identity. Same bones,
              totally different skin. Original art only — evoking the mood,
              never copying.
            </p>
          </div>
          <Link
            href="/"
            className="px-6 py-3 bg-[#8b0000] text-white rounded-full font-semibold hover:bg-[#4a0a0a] transition-colors"
          >
            Back to Home
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ThemePreview
            id="astronomer"
            title="The Astronomer"
            subtitle="Deep Space Noir"
            tone="Sparse, ominous, poetic. Heavy ink textures, drifting embers, gold stars."
            exampleText="The stars remember what we forget. Every swing is a refusal. We walk on, even in the dark."
            palette={astronomerPalette}
          />
          <ThemePreview
            id="pilot"
            title="The Pilot"
            subtitle="Control Room"
            tone="Crisp, urgent, technical, with a little humour. Scanlines, hex grids, sync rates."
            exampleText="SYNC RATE 62%. KEEP GOING. DO NOT RUN AWAY. PATTERN DETECTED."
            palette={pilotPalette}
          />
          <ThemePreview
            id="artist"
            title="The Artist"
            subtitle="Pastel Sparkle"
            tone="Warm, playful, encouraging. Bubbly, soft, sparkly. Mochi the companion reacts."
            exampleText="Ooh, look how pretty! You did it! Mochi is so happy. Let's bring the colour back."
            palette={artistPalette}
          />
          <ThemePreview
            id="station"
            title="Aurora Station"
            subtitle="Neutral — Awaiting Restoration"
            tone="Greyscale, colourless. Slowly gains colour as puzzles are solved."
            exampleText="The station drifts at the edge of space. One night, every colour vanished. Together, you bring it back."
            palette={stationPalette}
          />
        </div>

        <div className="mt-16 p-8 rounded-2xl border border-gray-700 bg-gray-900/30">
          <h2 className="text-2xl font-bold mb-6">Colour Restoration</h2>
          <p className="text-gray-400 mb-6">
            The station starts fully greyscale (station-grayscale: 100%). As each
            chapter is solved, colour pours back in. By the finale, the whole
            station glows in every colour at once.
          </p>
          <div className="flex gap-4">
            <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#8b0000] via-[#ff6600] to-[#ffd1dc]"
                style={{ width: "0%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
