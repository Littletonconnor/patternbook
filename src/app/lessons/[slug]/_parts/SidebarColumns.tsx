import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import { colors, measure } from "@/tokens/tokens.stylex";

const WIDE = "@media (min-width: 768px)";
const TOP_BAR = "57px";

const styles = stylex.create({
  columns: {
    display: "grid",
    flexGrow: 1,
    gridTemplateColumns: {
      [WIDE]: `${measure.sidebar} minmax(0, 1fr)`,
      default: "minmax(0, 1fr)",
    },
  },
  column: {
    display: { [WIDE]: "block", default: "none" },
    minWidth: 0,
  },
  sticky: {
    position: "sticky",
    borderRightColor: colors.line,
    borderRightStyle: "solid",
    borderRightWidth: 1,
    height: `calc(100dvh - ${TOP_BAR})`,
    top: TOP_BAR,
  },
});

type SidebarColumnsProps = {
  sidebar: ReactNode;
  children: ReactNode;
};

export function SidebarColumns({ sidebar, children }: SidebarColumnsProps) {
  return (
    <div {...stylex.props(styles.columns)}>
      <div {...stylex.props(styles.column)}>
        <div {...stylex.props(styles.sticky)}>{sidebar}</div>
      </div>
      {children}
    </div>
  );
}
