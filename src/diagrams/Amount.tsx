"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";

import { timing } from "@/tokens/timing";
import { colors } from "@/tokens/tokens.stylex";

import { solid } from "./roles";
import type { Role } from "./roles";

const styles = stylex.create({ track: { fill: colors.line } });

type AmountProps = {
  x: number;
  y: number;
  width: number;
  value: number;
  role?: Role;
  cut: boolean;
};

export function Amount({ x, y, width, value, role = "ink", cut }: AmountProps) {
  const filled = Math.max(0, Math.min(1, value)) * width;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height={4} rx={2} {...stylex.props(styles.track)} />
      <motion.rect
        height={4}
        rx={2}
        initial={false}
        animate={{ width: filled }}
        transition={{ duration: cut ? 0 : timing.travel / 1000, ease: "linear" }}
        {...stylex.props(solid[role])}
      />
    </g>
  );
}
