"use client";

import * as stylex from "@stylexjs/stylex";
import type { MotionValue } from "motion/react";

import type { Role } from "@/diagrams/roles";
import { text } from "@/diagrams/roles";
import { TimeAxis } from "@/diagrams/TimeAxis";
import { TimeBar } from "@/diagrams/TimeBar";
import type { Scale } from "@/diagrams/TimeBar";
import { type } from "@/tokens/typography";

import type { Row } from "./visitSteps";

const ROW = 24;

export type Placement = { left: number; top: number; scale: Scale };

type WaterfallProps = {
  rows: readonly Row[];
  time: MotionValue<number>;
  from: number;
  to: number;
  placement: Placement;
};

function roleOf(row: Row, from: number, to: number): Role {
  if ("skip" in row) {
    return "ghost";
  }
  return from < row.end && to > row.start ? "signal" : "ink";
}

function note(row: Row, to: number, scale: Scale) {
  if ("skip" in row) {
    return { x: scale.x, label: row.skip };
  }
  const x = scale.x + row.end * scale.perUnit + 8;
  return { x, label: to >= row.end ? `${row.end - row.start} ms` : "" };
}

export function Waterfall({ rows, time, from, to, placement }: WaterfallProps) {
  const { left, top, scale } = placement;
  return (
    <g>
      <text x={left} y={top - 12} {...stylex.props(type.labelSmall, text.muted)}>
        Waterfall
      </text>
      <TimeAxis
        time={time}
        scale={scale}
        top={top}
        bottom={top + rows.length * ROW}
        ticks={[0, 100, 200, 300]}
        unit="ms"
      />
      {rows.map((row, index) => {
        const y = top + index * ROW;
        const { x, label } = note(row, to, scale);
        return (
          <g key={row.name}>
            <text x={left} y={y + 16} {...stylex.props(type.ui, text.soft)}>
              {row.name}
            </text>
            {"start" in row && (
              <TimeBar
                time={time}
                scale={scale}
                y={y + 6}
                start={row.start}
                end={row.end}
                role={roleOf(row, from, to)}
              />
            )}
            <text x={x} y={y + 16} {...stylex.props(type.tag, text.muted)}>
              {label}
            </text>
          </g>
        );
      })}
    </g>
  );
}
