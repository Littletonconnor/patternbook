import * as stylex from "@stylexjs/stylex";

import { light, line } from "./roles";
import type { Role } from "./roles";

export type Point = readonly [number, number];

const styles = stylex.create({ wire: { fill: "none", strokeWidth: 1.5 } });

export function Wire({ from, to, role = "ink" }: { from: Point; to: Point; role?: Role }) {
  return (
    <line
      x1={from[0]}
      y1={from[1]}
      x2={to[0]}
      y2={to[1]}
      {...stylex.props(styles.wire, line[role], light.on)}
    />
  );
}
