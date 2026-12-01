import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import { colors, radius } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

const styles = stylex.create({
  base: {
    borderColor: "transparent",
    borderRadius: radius.mark,
    borderStyle: "solid",
    borderWidth: 1,
    paddingInline: 7,
    alignItems: "center",
    display: "inline-flex",
    whiteSpace: "nowrap",
    paddingBottom: 1,
    paddingTop: 3,
  },
});

const tones = stylex.create({
  neutral: { backgroundColor: colors.sunken, color: colors.inkSoft },
  read: { backgroundColor: colors.soundWash, color: colors.soundInk },
  new: { backgroundColor: colors.signalWash, color: colors.signalInk },
  kind: { borderColor: colors.lineStrong, backgroundColor: "transparent", color: colors.ink },
});

type BadgeProps = { tone?: keyof typeof tones; children: ReactNode };

export function Badge({ tone = "neutral", children }: BadgeProps) {
  return <span {...stylex.props(type.tag, styles.base, tones[tone])}>{children}</span>;
}
