"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";
import type { MotionValue } from "motion/react";

import { light, shape, solid } from "./roles";
import type { Role } from "./roles";
import { useHatch } from "./Stage";
import { useDerived } from "./useDerived";

const outlined = new Set<Role>(["fault", "ghost"]);

const styles = stylex.create({ edge: { strokeWidth: 1 } });

export type Scale = { x: number; perUnit: number };

type TimeBarProps = {
  time: MotionValue<number>;
  scale: Scale;
  y: number;
  start: number;
  end: number;
  role?: Role;
  height?: number;
};

export function TimeBar({ time, scale, y, start, end, role = "ink", height = 12 }: TimeBarProps) {
  const hatch = useHatch();
  const width = useDerived(time, (t) => Math.max(0, Math.min(t, end) - start) * scale.perUnit);
  const x = scale.x + start * scale.perUnit;
  return (
    <g>
      <motion.rect
        x={x}
        y={y}
        height={height}
        rx={3}
        width={width}
        {...stylex.props(outlined.has(role) ? shape[role] : solid[role], styles.edge, light.on)}
      />
      {role === "fault" && (
        <motion.rect x={x} y={y} height={height} rx={3} width={width} fill={hatch} />
      )}
    </g>
  );
}
