"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";
import type { MotionValue } from "motion/react";

import type { Role } from "@/diagrams/roles";
import { line, text } from "@/diagrams/roles";
import { TimeAxis } from "@/diagrams/TimeAxis";
import { TimeBar } from "@/diagrams/TimeBar";
import type { Scale } from "@/diagrams/TimeBar";
import { slide } from "@/diagrams/transitions";
import { type } from "@/tokens/typography";

import type { Kind, Segment } from "./loads";

export type LanePlace = { labelX: number; top: number; scale: Scale };

const lanes = ["Parser", "app.css", "app.js", "Run app.js"];

const styles = stylex.create({ paint: { strokeWidth: 1.5 } });

const kindRole: Record<Kind, Role> = {
  parse: "ink",
  net: "ink",
  run: "ink",
  blocked: "fault",
  paused: "ghost",
};

function roleOf(segment: Segment, from: number, to: number): Role {
  const growing = from < segment.end && to > segment.start;
  return growing && kindRole[segment.kind] === "ink" ? "signal" : kindRole[segment.kind];
}

type LanesProps = {
  place: LanePlace;
  time: MotionValue<number>;
  segments: readonly Segment[];
  from: number;
  to: number;
  firstPaint: number;
  painted: boolean;
  cut: boolean;
};

export function Lanes({ place, time, segments, from, to, firstPaint, painted, cut }: LanesProps) {
  const { labelX, top, scale } = place;
  const laneY = (lane: number) => top + 40 + lane * 40;
  const paintX = scale.x + firstPaint * scale.perUnit;
  return (
    <g>
      {lanes.map((name, index) => (
        <text key={name} x={labelX} y={laneY(index) + 20} {...stylex.props(type.ui, text.soft)}>
          {name}
        </text>
      ))}
      <TimeAxis
        time={time}
        scale={scale}
        top={top + 32}
        bottom={top + 196}
        ticks={[0, 100, 200, 300]}
        unit="ms"
      />
      {segments.map((segment) => (
        <g key={`${segment.lane}-${segment.start}`}>
          <TimeBar
            time={time}
            scale={scale}
            y={laneY(segment.lane) + 8}
            height={16}
            start={segment.start}
            end={segment.end}
            role={roleOf(segment, from, to)}
          />
          {segment.label && to > segment.start && (
            <text
              x={scale.x + segment.start * scale.perUnit + 6}
              y={laneY(segment.lane) + 20}
              {...stylex.props(type.tag, text[kindRole[segment.kind]])}
            >
              {segment.label}
            </text>
          )}
        </g>
      ))}
      <motion.g initial={false} animate={{ opacity: painted ? 1 : 0 }} transition={slide(cut)}>
        <line
          x1={paintX}
          x2={paintX}
          y1={top + 28}
          y2={top + 200}
          {...stylex.props(styles.paint, line.sound)}
        />
        <text x={paintX + 6} y={top + 24} {...stylex.props(type.tag, text.sound)}>
          {`first paint ${firstPaint} ms`}
        </text>
      </motion.g>
    </g>
  );
}
