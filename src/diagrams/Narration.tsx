import * as stylex from "@stylexjs/stylex";

import { colors, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

const styles = stylex.create({
  bar: {
    gap: space.s4,
    paddingBlock: space.s3,
    paddingInline: space.s4,
    alignItems: "baseline",
    boxSizing: "border-box",
    display: "flex",
    borderTopColor: colors.line,
    borderTopStyle: "solid",
    borderTopWidth: 1,
    minHeight: 48,
  },
  count: { color: colors.inkMuted, flexShrink: 0 },
  say: { margin: 0, color: colors.ink, textWrap: "pretty" },
});

type NarrationProps = { number: number; count: number; say: string };

export function Narration({ number, count, say }: NarrationProps) {
  return (
    <div {...stylex.props(styles.bar)}>
      <span {...stylex.props(type.number, styles.count)}>
        Step {number} / {count}
      </span>
      <p aria-live="polite" {...stylex.props(type.small, styles.say)}>
        {say}
      </p>
    </div>
  );
}
