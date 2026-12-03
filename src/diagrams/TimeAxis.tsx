"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";
import type { MotionValue } from "motion/react";

import { colors } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import { line, text } from "./roles";
import type { Scale } from "./TimeBar";
import { useDerived } from "./useDerived";

const styles = stylex.create({
  grid: { stroke: colors.line, strokeWidth: 1 },
  origin: { stroke: colors.lineStrong, strokeWidth: 1 },
  head: { strokeWidth: 1.5 },
});

type TimeAxisProps = {
  time: MotionValue<number>;
  scale: Scale;
  top: number;
  bottom: number;
  ticks: readonly number[];
  unit: string;
};

export function TimeAxis({ time, scale, top, bottom, ticks, unit }: TimeAxisProps) {
  const head = useDerived(time, (t) => scale.x + t * scale.perUnit);
  return (
    <g>
      {ticks.map((tick) => {
        const x = scale.x + tick * scale.perUnit;
        return (
          <g key={tick}>
            <line
              x1={x}
              x2={x}
              y1={top}
              y2={bottom}
              {...stylex.props(tick === 0 ? styles.origin : styles.grid)}
            />
            <text x={x} y={bottom + 16} textAnchor="middle" {...stylex.props(type.tag, text.muted)}>
              {tick === 0 ? "0" : `${tick} ${unit}`}
            </text>
          </g>
        );
      })}
      <motion.line
        x1={head}
        x2={head}
        y1={top - 4}
        y2={bottom + 4}
        {...stylex.props(styles.head, line.signal)}
      />
    </g>
  );
}
