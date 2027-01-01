/** Clock & font style presets. Each combines a render MODE (how digits animate)
 *  with a display FONT + weight, plus an optional SKIN (glow / gradient) that
 *  gives the popular, premium looks. The picker exposes these; the Clock renders them. */
import type { CSSProperties } from "react";

export type ClockMode = "rolling" | "flip" | "plain" | "swap";

/** Per-digit swap animation skin (mode: "swap"). */
export type SwapVariant = "led" | "lcd" | "glitch" | "ember";

export type ClockPreset = {
  id: string;
  label: string;
  mode: ClockMode;
  /** CSS font-family value (uses next/font variables registered on <html>). */
  font: string;
  weight: number;
  tracking: string;
  /** outline-only text (stroked, transparent fill) */
  outline?: boolean;
  /** neon/tube glow — a CSS color used to build a layered text-shadow */
  glow?: string;
  /** gradient text fill (background-clip: text). Forces a solid transparent fill. */
  gradient?: string;
  /** animate the gradient position for a living shimmer (aurora) */
  shimmer?: boolean;
  /** solid text color override (default --color-snow) */
  color?: string;
  /** swap-mode animation skin — the digit colors/glow live in CSS (.swap-*) */
  variant?: SwapVariant;
};

export const CLOCK_PRESETS: ClockPreset[] = [
  { id: "standard", label: "Dot-Matrix", mode: "rolling", font: "var(--font-doto)", weight: 700, tracking: "-0.02em" },
  { id: "flip", label: "Split-Flap", mode: "flip", font: "var(--font-hanken)", weight: 600, tracking: "-0.02em" },
  { id: "serif", label: "Editorial", mode: "plain", font: "var(--font-lora)", weight: 500, tracking: "-0.02em" },
  { id: "led", label: "LED Matrix", mode: "swap", font: "var(--font-doto)", weight: 600, tracking: "0em", variant: "led", color: "#86efac" },
  { id: "outline", label: "Ghost", mode: "plain", font: "var(--font-hanken)", weight: 600, tracking: "-0.02em", outline: true },
];

export const DEFAULT_PRESET = CLOCK_PRESETS[0];

export const presetById = (id: string): ClockPreset =>
  CLOCK_PRESETS.find((p) => p.id === id) ?? DEFAULT_PRESET;

/**
 * The visual skin (color / stroke / gradient / glow) for a preset, independent
 * of font sizing. `scale` tunes stroke width + glow blur so previews (small)
 * and the hero clock (huge) both read correctly.
 */
export function clockFaceStyle(p: ClockPreset, scale = 1): CSSProperties {
  if (p.outline) {
    return { color: "transparent", WebkitTextStroke: `${Math.max(1, 2 * scale)}px var(--color-snow)` };
  }
  if (p.gradient) {
    return {
      backgroundImage: p.gradient,
      backgroundSize: p.shimmer ? "220% auto" : "100% auto",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      color: "transparent",
      WebkitTextFillColor: "transparent",
    };
  }
  const style: CSSProperties = { color: p.color ?? "var(--color-snow)" };
  if (p.glow) {
    style.textShadow = `0 0 ${8 * scale}px ${p.glow}, 0 0 ${22 * scale}px ${p.glow}`;
  }
  return style;
}
