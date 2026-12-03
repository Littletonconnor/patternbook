"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";

import { light, shape, text } from "@/diagrams/roles";
import { stagger } from "@/diagrams/transitions";
import { colors } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import type { Line } from "./exchanges";

export const CARD_WIDTH = 360;
export const LINES_TOP = 40;
export const LINE = 22;

const styles = stylex.create({
  card: { strokeWidth: 1.5 },
  rule: { stroke: colors.line, strokeWidth: 1 },
  blank: { fontStyle: "italic" },
  status: { fontWeight: 500 },
});

type TextCardProps = {
  x: number;
  y: number;
  title: string;
  lines: readonly Line[];
  shown: boolean;
  focus: number | undefined;
  tone: "sound" | "focus";
  cut: boolean;
};

function opacity(shown: boolean, line: Line, focus: number | undefined) {
  if (!shown) {
    return 0;
  }
  return focus === undefined || focus === line.part ? 1 : 0.55;
}

function nameTone(line: Line, tone: "sound" | "focus") {
  if (line.status) {
    return tone;
  }
  return line.name === "" && !line.value ? "muted" : "ink";
}

export function TextCard({ x, y, title, lines, shown, focus, tone, cut }: TextCardProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={CARD_WIDTH}
        height={240}
        rx={8}
        {...stylex.props(styles.card, light.on, shape[shown ? "ink" : "ghost"])}
      />
      <line x1={0} x2={CARD_WIDTH} y1={28} y2={28} {...stylex.props(styles.rule)} />
      <text x={12} y={18} {...stylex.props(type.labelSmall, text.muted)}>
        {title}
      </text>
      {lines.map((line, index) => (
        <motion.text
          key={`${index}-${line.name}`}
          x={16}
          y={LINES_TOP + index * LINE + 15}
          initial={false}
          animate={{ opacity: opacity(shown, line, focus) }}
          transition={stagger(cut || !shown, index)}
          {...stylex.props(type.codeSmall)}
        >
          <tspan
            {...stylex.props(
              text[nameTone(line, tone)],
              line.status && styles.status,
              !line.name && !line.value && styles.blank,
            )}
          >
            {line.name || (line.value ? "" : "(blank line)")}
          </tspan>
          <tspan {...stylex.props(text.soft)}>{line.value}</tspan>
        </motion.text>
      ))}
    </g>
  );
}
