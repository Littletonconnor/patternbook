import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import { colors, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";
import { Button } from "@/ui/Button";

export type UpToThree<T> = readonly [] | readonly [T] | readonly [T, T] | readonly [T, T, T];

export type Action = { label: string; onPress: () => void; disabled?: boolean };

export type Readout = { label: string; value: ReactNode };

const PHONE = "@media (max-width: 639px)";

const styles = stylex.create({
  bar: {
    gap: `${space.s3} ${space.s6}`,
    paddingBlock: space.s3,
    paddingInline: space.s4,
    alignItems: { [PHONE]: "stretch", default: "center" },
    display: "flex",
    flexDirection: { [PHONE]: "column", default: "row" },
    justifyContent: "space-between",
    borderTopColor: colors.line,
    borderTopStyle: "solid",
    borderTopWidth: 1,
  },
  actions: { gap: space.s2, display: "flex", flexWrap: "wrap" },
  readouts: { margin: 0, gap: space.s6, display: "flex", flexWrap: "wrap" },
  readout: { gap: space.s1, display: "flex", flexDirection: "column" },
  label: { color: colors.inkMuted },
  value: { margin: 0, color: colors.ink },
});

type ControlBarProps = {
  actions: UpToThree<Action>;
  readouts: UpToThree<Readout>;
  choice: ReactNode;
};

export function ControlBar({ actions, readouts, choice }: ControlBarProps) {
  if (actions.length === 0 && readouts.length === 0 && !choice) {
    return null;
  }
  return (
    <div {...stylex.props(styles.bar)}>
      <div {...stylex.props(styles.actions)}>
        {choice}
        {actions.map((action, index) => (
          <Button
            key={action.label}
            variant={index === 0 ? "primary" : "secondary"}
            disabled={action.disabled}
            onClick={action.onPress}
          >
            {action.label}
          </Button>
        ))}
      </div>
      <dl {...stylex.props(styles.readouts)}>
        {readouts.map((readout) => (
          <div key={readout.label} {...stylex.props(styles.readout)}>
            <dt {...stylex.props(type.labelSmall, styles.label)}>{readout.label}</dt>
            <dd {...stylex.props(type.value, styles.value)}>{readout.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
