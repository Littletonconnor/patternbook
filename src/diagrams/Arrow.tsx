"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";
import type { MotionValue } from "motion/react";

import { light, line, solid } from "./roles";
import { useDerived } from "./useDerived";
import type { Point } from "./Wire";

export type Tense = "past" | "now" | "future";

const styles = stylex.create({
  line: { fill: "none", strokeLinecap: "round", strokeWidth: 1.5 },
  drawing: { strokeDasharray: "1 1" },
});

const roles = { past: "ink", now: "signal", future: "ghost" } as const;

function head([x1, y1]: Point, [x2, y2]: Point) {
  const length = Math.hypot(x2 - x1, y2 - y1) || 1;
  const [ux, uy] = [(x2 - x1) / length, (y2 - y1) / length];
  const [bx, by] = [x2 - ux * 9, y2 - uy * 9];
  return `${x2},${y2} ${bx - uy * 4},${by + ux * 4} ${bx + uy * 4},${by - ux * 4}`;
}

type ArrowProps = {
  from: Point;
  to: Point;
  tense: Tense;
  drawn: MotionValue<number>;
  landed: boolean;
};

export function Arrow({ from, to, tense, drawn, landed }: ArrowProps) {
  const role = roles[tense];
  const offset = useDerived(drawn, (value) => 1 - value);
  const path = `M ${from[0]} ${from[1]} L ${to[0]} ${to[1]}`;
  return (
    <g>
      {tense === "now" ? (
        <motion.path
          d={path}
          pathLength={1}
          strokeDashoffset={offset}
          {...stylex.props(styles.line, line.signal, styles.drawing)}
        />
      ) : (
        <path d={path} {...stylex.props(styles.line, line[role], light.on)} />
      )}
      {(tense !== "now" || landed) && (
        <polygon points={head(from, to)} {...stylex.props(solid[role], light.on)} />
      )}
    </g>
  );
}
