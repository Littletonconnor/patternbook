import * as stylex from "@stylexjs/stylex";

import { type } from "@/tokens/typography";

import { shape, text } from "./roles";
import type { Role } from "./roles";

const CHAR = 6.6;

const styles = stylex.create({ edge: { strokeWidth: 1 } });

export function chipWidth(label: string) {
  return Math.round(label.length * CHAR + 16);
}

type ChipProps = { x: number; y: number; label: string; role?: Role };

export function Chip({ x, y, label, role = "signal" }: ChipProps) {
  const width = chipWidth(label);
  return (
    <g transform={`translate(${x - width / 2} ${y})`}>
      <rect width={width} height={20} rx={6} {...stylex.props(styles.edge, shape[role])} />
      <text x={width / 2} y={14} textAnchor="middle" {...stylex.props(type.tag, text[role])}>
        {label}
      </text>
    </g>
  );
}
