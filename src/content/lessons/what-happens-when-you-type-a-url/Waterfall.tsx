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

const scale: Scale = { x: 144, perUnit: 2 };
const TOP = 264;
const ROW = 24;

type WaterfallProps = { rows: readonly Row[]; time: MotionValue<number>; from: number; to: number };

function roleOf(row: Row, from: number, to: number): Role {
  if ("skip" in row) {
    return "ghost";
  }
  return from < row.end && to > row.start ? "signal" : "ink";
}

function note(row: Row, to: number) {
  if ("skip" in row) {
    return { x: scale.x, label: row.skip };
  }
  const x = scale.x + row.end * scale.perUnit + 8;
  return { x, label: to >= row.end ? `${row.end - row.start} ms` : "" };
}

export function Waterfall({ rows, time, from, to }: WaterfallProps) {
  return (
    <g>
      <text x={48} y={252} {...stylex.props(type.labelSmall, text.muted)}>
        Waterfall
      </text>
      <TimeAxis
        time={time}
        scale={scale}
        top={TOP}
        bottom={TOP + rows.length * ROW}
        ticks={[0, 100, 200, 300]}
        unit="ms"
      />
      {rows.map((row, index) => {
        const y = TOP + index * ROW;
        const { x, label } = note(row, to);
        return (
          <g key={row.name}>
            <text x={48} y={y + 16} {...stylex.props(type.ui, text.soft)}>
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
