import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import { colors, radius, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

const styles = stylex.create({
  row: { gap: space.s3, alignItems: "center", display: "flex" },
  actor: {
    borderColor: colors.ink,
    borderRadius: radius.control,
    borderStyle: "solid",
    borderWidth: 1.5,
    paddingBlock: space.s2,
    paddingInline: space.s4,
    alignItems: "center",
    backgroundColor: colors.surface,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    minWidth: 136,
  },
  actorSmall: { paddingBlock: space.s1, minWidth: 104 },
  worked: { borderColor: colors.sound, backgroundColor: colors.soundWash },
  name: { fontWeight: 500 },
  muted: { color: colors.inkMuted },
  cell: {
    borderColor: colors.lineStrong,
    borderRadius: radius.mark,
    borderStyle: "solid",
    borderWidth: 1,
    paddingBlock: space.s1,
    paddingInline: space.s2,
    backgroundColor: colors.surface,
    color: colors.ink,
  },
  wire: { backgroundColor: colors.ink, height: 1.5, width: 36 },
  dot: {
    borderRadius: "50%",
    backgroundColor: colors.signal,
    boxShadow: `0 0 0 4px ${colors.signalWash}`,
    flexShrink: 0,
    height: 12,
    width: 12,
  },
  chip: {
    borderRadius: radius.mark,
    borderStyle: "solid",
    borderWidth: 1,
    paddingInline: space.s2,
  },
  signal: {
    borderColor: colors.signal,
    backgroundColor: colors.signalWash,
    color: colors.signalInk,
  },
  focus: {
    borderColor: colors.focus,
    backgroundColor: colors.focusWash,
    color: colors.focusInk,
  },
});

type ActorProps = { name: string; detail: string; worked?: boolean; small?: boolean };

export function Actor({ name, detail, worked = false, small = false }: ActorProps) {
  return (
    <span {...stylex.props(styles.actor, small && styles.actorSmall, worked && styles.worked)}>
      <span {...stylex.props(type.ui, styles.name)}>{name}</span>
      <span {...stylex.props(type.tag, styles.muted)}>{detail}</span>
    </span>
  );
}

export function Cell({ children }: { children: ReactNode }) {
  return <span {...stylex.props(type.tag, styles.cell)}>{children}</span>;
}

export function Chip({ tone, children }: { tone: "signal" | "focus"; children: ReactNode }) {
  return <span {...stylex.props(type.tag, styles.chip, styles[tone])}>{children}</span>;
}

export function Row({ children }: { children: ReactNode }) {
  return <span {...stylex.props(styles.row)}>{children}</span>;
}

export function Message({ label }: { label: string }) {
  return (
    <Row>
      <span {...stylex.props(styles.wire)} />
      <span {...stylex.props(styles.dot)} />
      <Chip tone="signal">{label}</Chip>
      <span {...stylex.props(styles.wire)} />
    </Row>
  );
}
