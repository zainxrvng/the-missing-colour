"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { WorldTransition } from "@/components/WorldTransition";

const astronomerPalette = ["#0a0a0a", "#120f0f", "#8b0000", "#4a0a0a", "#d4af37"];
const pilotPalette = ["#05001a", "#1a0033", "#ff6600", "#4a004a", "#00ff4a"];
const artistPalette = ["#fff0f5", "#ffe6f2", "#ffd1dc", "#e1bee7", "#fff9c4"];
const stationPalette = ["#0a0a0a", "#1a1a1a", "#666666", "#333333", "#999999"];

export default function Themes() {
  const [transition, setTransition] = React.useState<{
    from: string;
    to: string;
    visible: boolean;
  } | null>(null);

  const startTransition = (from: string, to: string) => {
    setTransition({ from, to, visible: true });
    setTimeout(() => setTransition(null), 2600);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 overflow-x-auto">
      <Link
        href="/"
        className="inline-block mb-8 px-5 py-2 rounded-full border border-theme-accent text-theme-accent text-sm font-semibold hover:bg-theme-accent hover:text-theme-bg transition-colors shrink-0"
      >
        Back to Home
      </Link>

      {transition && (
        <WorldTransition
          from={transition.from as any}
          to={transition.to as any}
          visible={transition.visible}
        />
      )}

      <div className="max-w-[700px] mx-auto overflow-x-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-2 theme-highlight truncate-2">
              The Three Visual Worlds
            </h1>
            <p className="text-theme-highlight/80 text-lg max-w-md leading-relaxed truncate-2">
              Each player has a fully separate visual identity. Same bones,
              totally different skin. Original art only — evoking the mood,
              never copying copyrighted characters, logos or panels.
            </p>
          </div>
          <div className="flex gap-3 shrink-0 overflow-x-auto">
            <button
              onClick={() => startTransition("station", "astronomer")}
              className="w-10 h-10 rounded-full border-2 border-d4af37 hover:scale-110 transition-transform shrink-0"
              style={{ backgroundColor: "#8b0000" }}
              title="Astronomer"
            />
            <button
              onClick={() => startTransition("station", "pilot")}
              className="w-10 h-10 rounded-full border-2 border-ff6600 hover:scale-110 transition-transform shrink-0"
              style={{ backgroundColor: "#ff6600" }}
              title="Pilot"
            />
            <button
              onClick={() => startTransition("station", "artist")}
              className="w-10 h-10 rounded-full border-2 border-ffd1dc hover:scale-110 transition-transform shrink-0"
              style={{ backgroundColor: "#ffd1dc" }}
              title="Artist"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-x-auto">
          {/* Astronomer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="theme-preview relative p-6 md:p-8 rounded-[32px] border-4 border-black min-h-[520px] flex flex-col overflow-hidden group shrink-0 overflow-x-auto"
            style={{
              backgroundColor: astronomerPalette[0],
              color: astronomerPalette[4],
              borderColor: "#000",
            }}
          >
            <div className="astronomer-hatch absolute inset-0 opacity-30 pointer-events-none" />
            <div className="astronomer-vignette absolute inset-0 pointer-events-none" />
            <div className="astronomer-embers absolute inset-0 pointer-events-none opacity-50" />
            <div className="astronomer-starfield absolute inset-0 pointer-events-none opacity-40" />

            <div className="relative z-10 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg border-2 border-white/20 shrink-0" style={{ backgroundColor: "#8b0000", color: "#fff" }}>
                  ★
                </div>
                <span className="text-2xl font-bold tracking-tighter text-theme-highlight uppercase tracking-widest shrink-0">The Astronomer</span>
              </div>

              <div className="astronomer-panel flex-1 p-5 mb-4 relative z-10 shrink-0 overflow-x-auto">
                <h3 className="astronomer-heading text-sm mb-3 opacity-90 truncate-2">Deep Space Noir</h3>
                <p className="astronomer-body text-xs leading-relaxed opacity-85 truncate-2">
                  "The stars remember what we forget. Every swing is a refusal. We walk on, even in the dark."
                </p>
              </div>

              <div className="flex gap-3 mb-6 shrink-0 overflow-x-auto">
                {astronomerPalette.map((c, i) => (
                  <div key={i} className="w-5 h-5 rounded-full border border-white/10 shrink-0" style={{ backgroundColor: c }} />
                ))}
              </div>

              <button className="astronomer-button px-5 py-2.5 text-xs mb-auto shrink-0 truncate-2">
                Enter the Dark
              </button>
            </div>

            <div className="astronomer-blade absolute right-[-10%] bottom-[-20%] w-[60vw] max-w-[500px] opacity-15 pointer-events-none shrink-0" style={{ transform: "rotate(-8deg)" }}>
              ▼
            </div>
            <div className="astronomer-sigil absolute z-20 top-6 right-6 shrink-0">◆</div>
          </motion.div>

          {/* Pilot */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="theme-preview p-6 md:p-8 rounded-[32px] border-4 min-h-[520px] flex flex-col overflow-hidden bg-[#05001a] text-white border-[#ff6600] shrink-0 overflow-x-auto"
          >
            <div className="pilot-hex-grid absolute inset-0 z-0 shrink-0" />
            <div className="relative z-10 flex flex-col flex-1 shrink-0 overflow-x-auto">
              <div className="pilot-title-card mb-6 shrink-0 overflow-x-auto">
                <div className="pilot-title-main shrink-0 truncate-2">SYNC</div>
                <div className="pilot-title-main shrink-0 truncate-2">RATE</div>
                <div className="pilot-title-sub shrink-0 truncate-2">THE PILOT · CONTROL ROOM</div>
              </div>

              <div className="flex gap-3 mb-4 shrink-0 overflow-x-auto">
                {pilotPalette.map((c, i) => (
                  <div key={i} className="w-5 h-5 rounded-sm border border-white/10 shrink-0" style={{ backgroundColor: c }} />
                ))}
              </div>

              <div className="pilot-sync-meter mb-3 shrink-0 overflow-x-auto">
                <div className="pilot-sync-fill" style={{ width: "62%" }} />
              </div>
              <div className="text-[10px] text-[#00ff4a]/70 font-mono mb-6 uppercase tracking-widest shrink-0 truncate-2">
                SYNC RATE 62% — STABLE
              </div>

              <div className="pilot-warning mb-6 shrink-0 truncate-2">WARNING: POWER FLUCTUATION IN SECTOR 4</div>

              <div className="flex gap-2 mb-6 shrink-0 overflow-x-auto">
                <button className="pilot-button px-4 py-2 shrink-0 truncate-2">OVERRIDE</button>
                <button className="pilot-button px-4 py-2 opacity-50 shrink-0 truncate-2">LOCKED</button>
              </div>

              <div className="text-[10px] text-[#00ff4a]/60 font-mono mb-auto space-y-1 shrink-0 overflow-x-auto">
                <div className="pilot-boot-line shrink-0 truncate-2">[BOOT] INITIALIZING...</div>
                <div className="pilot-boot-line done shrink-0 truncate-2">[OK] CONTROL ROOM ONLINE</div>
                <div className="pilot-boot-line done shrink-0 truncate-2">[OK] NEURAL LINK ESTABLISHED</div>
              </div>
            </div>

            <div className="absolute z-20 top-6 right-6 w-12 h-12 border-2 border-[#ff6600] pilot-badge-clip flex items-center justify-center shrink-0" style={{ backgroundColor: "#05001a" }}>
              <span className="text-[#ff6600] font-bold text-xs shrink-0">⚡</span>
            </div>
          </motion.div>

          {/* Artist */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="theme-preview p-6 md:p-8 rounded-[48px] border-4 min-h-[520px] flex flex-col overflow-hidden bg-[#fff0f5] border-[#ffd1dc] shrink-0 overflow-x-auto"
          >
            <div className="artist-sparkles absolute inset-0 z-0 shrink-0" />
            <div className="artist-bubbles absolute inset-0 z-0 shrink-0" />

            <div className="relative z-10 flex flex-col flex-1 shrink-0 overflow-x-auto">
              <div className="flex items-center gap-3 mb-6">
                <div className="mochi w-12 h-16 flex flex-col items-center justify-center relative shrink-0">
                  <div className="mochi-head shrink-0">
                    <div className="mochi-ear left shrink-0" />
                    <div className="mochi-ear right shrink-0" />
                    <div className="mochi-eye left shrink-0" />
                    <div className="mochi-eye right shrink-0" />
                  </div>
                  <div className="mochi-bow shrink-0" />
                  <div className="mochi-body shrink-0" />
                </div>
                <span className="text-2xl font-extrabold tracking-tight text-[#e1bee7] shrink-0">The Artist</span>
              </div>

              <div className="artist-gradient artist-rounded artist-shadow p-6 mb-6 flex-1 flex flex-col justify-between relative z-10 shrink-0 overflow-x-auto">
                <h3 className="artist-heading text-sm mb-3 uppercase tracking-wider text-[#5a3a5a]/80 shrink-0 truncate-2">Pastel Sparkle</h3>
                <p className="artist-body text-sm leading-relaxed text-[#5a3a5a] truncate-2">
                  "Ooh, look how pretty! You did it! Mochi is so happy. Let's bring the colour back."
                </p>
                <div className="mt-4 flex items-center gap-2 shrink-0 overflow-x-auto">
                  <span className="text-[10px] text-[#5a3a5a]/60 uppercase tracking-widest font-bold shrink-0 truncate-2">Mochi reacts to every solve</span>
                  <div className="w-3 h-3 rounded-full bg-[#fff9c4] animate-pulse shrink-0" />
                </div>
              </div>

              <div className="flex gap-3 mb-6 shrink-0 overflow-x-auto">
                {artistPalette.map((c, i) => (
                  <div key={i} className="w-5 h-5 rounded-full border border-white/30 shadow-sm shrink-0" style={{ backgroundColor: c }} />
                ))}
              </div>

              <button className="artist-button px-6 py-2.5 text-sm mb-auto shrink-0 shadow-lg truncate-2">
                Enter the Pastel
              </button>
            </div>
          </motion.div>

          {/* Station */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="theme-preview p-6 md:p-8 rounded-[32px] border-4 border-[#666666] min-h-[520px] flex flex-col overflow-hidden bg-[#0a0a0a] text-[#999999] station-filter shrink-0 overflow-x-auto"
          >
            <div className="relative z-10 flex flex-col flex-1 shrink-0 overflow-x-auto">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg border-2 border-white/20 shrink-0" style={{ backgroundColor: "#666666", color: "#fff" }}>
                  ●
                </div>
                <span className="text-2xl font-bold tracking-tighter text-[#999999] uppercase tracking-widest shrink-0 truncate-2">Aurora Station</span>
              </div>

              <div className="flex-1 p-6 border border-[#666666]/30 mb-6 flex flex-col justify-center items-center text-center shrink-0 overflow-x-auto">
                <span className="text-sm uppercase tracking-widest font-bold mb-2 theme-accent truncate-2">Neutral — Awaiting Restoration</span>
                <div className="w-24 h-1 bg-[#333333] rounded-full overflow-hidden mb-4 shrink-0">
                  <div className="h-full bg-[#999999] w-[40%]" />
                </div>
                <p className="text-xs truncate-2">Greyscale until colour returns</p>
              </div>

              <div className="flex gap-3 shrink-0 overflow-x-auto">
                {stationPalette.map((c, i) => (
                  <div key={i} className="w-5 h-5 rounded-full border border-white/10 shrink-0" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 p-8 rounded-[32px] border border-theme-accent/30 bg-theme-surface/50 shrink-0 overflow-x-auto">
          <h2 className="text-2xl font-bold mb-6 theme-highlight shrink-0 truncate-2">Colour Restoration</h2>
          <p className="text-theme-highlight/80 mb-6 leading-relaxed truncate-2">
            The station starts fully greyscale (station-grayscale: 100%). As each
            chapter is solved, colour pours back in. By the finale, the whole
            station glows in every colour at once.
          </p>
          <div className="flex items-center gap-4 shrink-0 overflow-x-auto">
            <div className="flex-1 h-2 bg-theme-accent-dark rounded-full overflow-hidden shrink-0">
              <div className="h-full bg-gradient-to-r from-[#8b0000] via-[#ff6600] to-[#ffd1dc] w-full" />
            </div>
            <span className="text-sm font-mono text-theme-highlight shrink-0 truncate-2">100% restored</span>
          </div>
        </div>
      </div>
    </div>
  );
}
