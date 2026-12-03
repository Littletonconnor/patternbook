import * as stylex from "@stylexjs/stylex";

import { colors, motion } from "@/tokens/tokens.stylex";

export type Role = "ink" | "signal" | "focus" | "sound" | "fault" | "ghost";

const REDUCED = "@media (prefers-reduced-motion: reduce)";

export const light = stylex.create({
  on: {
    transitionDuration: {
      [REDUCED]: "0s",
      default: motion.move,
      [stylex.when.ancestor(":is([data-cut])")]: "0s",
    },
    transitionProperty: "fill, stroke, opacity",
    transitionTimingFunction: motion.easeOut,
  },
});

export const shape = stylex.create({
  ink: { fill: colors.surface, stroke: colors.ink },
  signal: { fill: colors.signalWash, stroke: colors.signal },
  focus: { fill: colors.focusWash, stroke: colors.focus },
  sound: { fill: colors.soundWash, stroke: colors.sound },
  fault: { fill: colors.faultWash, stroke: colors.fault },
  ghost: { fill: "none", stroke: colors.lineStrong, strokeDasharray: "4 4" },
});

export const line = stylex.create({
  ink: { stroke: colors.ink },
  signal: { stroke: colors.signal },
  focus: { stroke: colors.focus },
  sound: { stroke: colors.sound },
  fault: { stroke: colors.fault },
  ghost: { stroke: colors.lineStrong, strokeDasharray: "4 4" },
});

export const solid = stylex.create({
  ink: { fill: colors.ink },
  signal: { fill: colors.signal },
  focus: { fill: colors.focus },
  sound: { fill: colors.sound },
  fault: { fill: colors.fault },
  ghost: { fill: colors.lineStrong },
});

export const text = stylex.create({
  ink: { fill: colors.ink },
  signal: { fill: colors.signalInk },
  focus: { fill: colors.focusInk },
  sound: { fill: colors.soundInk },
  fault: { fill: colors.faultInk },
  ghost: { fill: colors.inkMuted },
  muted: { fill: colors.inkMuted },
  soft: { fill: colors.inkSoft },
});
