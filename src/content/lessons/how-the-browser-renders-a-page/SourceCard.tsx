"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";
import type { MotionValue } from "motion/react";

import { light, shape, text } from "@/diagrams/roles";
import type { Role } from "@/diagrams/roles";
import { useDerived } from "@/diagrams/useDerived";
import { colors } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import { parserLine } from "./loads";
import type { Segment } from "./loads";

const TOP = 62;
const LINE = 24;

const styles = stylex.create({
  card: { strokeWidth: 1.5 },
  rule: { stroke: colors.line, strokeWidth: 1 },
  cursor: { strokeWidth: 0 },
  attribute: { fontWeight: 500 },
});

const source = [
  "<html>",
  "<head>",
  '  <link rel="stylesheet" href="app.css">',
  '  <script src="app.js"',
  "</head>",
  "<body>",
  "  <h1>Hello</h1>",
  "  <p>…</p>",
  "  <p>…</p>",
  "  <p>…</p>",
  "</body>",
];

export type SourcePlace = { x: number; y: number; width: number };

type SourceProps = {
  place: SourcePlace;
  time: MotionValue<number>;
  segments: readonly Segment[];
  attribute: string;
  parsedTo: number;
  cursor: Role;
};

export function SourceCard({ place, time, segments, attribute, parsedTo, cursor }: SourceProps) {
  const y = useDerived(time, (t) => TOP + Math.round(parserLine(segments, t)) * LINE);
  const { width } = place;
  return (
    <g transform={`translate(${place.x - 32} ${place.y - 24})`}>
      <rect
        x={32}
        y={24}
        width={width}
        height={320}
        rx={8}
        {...stylex.props(styles.card, shape.ink)}
      />
      <line x1={32} x2={32 + width} y1={52} y2={52} {...stylex.props(styles.rule)} />
      <text x={44} y={42} {...stylex.props(type.labelSmall, text.muted)}>
        index.html
      </text>
      <motion.rect
        x={34}
        y={y}
        width={width - 4}
        height={LINE}
        {...stylex.props(styles.cursor, shape[cursor], light.on)}
      />
      {source.map((line, index) => (
        <text
          key={line + String(index)}
          x={44}
          y={TOP + index * LINE + 16}
          xmlSpace="preserve"
          {...stylex.props(type.number, text[index <= parsedTo ? "ink" : "muted"])}
        >
          {line}
          {index === 3 && (
            <>
              <tspan {...stylex.props(text.focus, styles.attribute)}>{attribute}</tspan>
              {"></script>"}
            </>
          )}
        </text>
      ))}
    </g>
  );
}
