import * as stylex from "@stylexjs/stylex";

import { colors } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import type { Box } from "./Actor";

const styles = stylex.create({
  edge: { fill: "none", stroke: colors.lineStrong, strokeDasharray: "4 4", strokeWidth: 1 },
  name: { fill: colors.inkMuted },
});

export function Boundary({ x, y, width, height, name }: Box & { name: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height={height} rx={12} {...stylex.props(styles.edge)} />
      <text x={12} y={18} {...stylex.props(type.labelSmall, styles.name)}>
        {name}
      </text>
    </g>
  );
}
