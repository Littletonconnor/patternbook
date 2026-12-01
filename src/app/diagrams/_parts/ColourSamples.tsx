import * as stylex from "@stylexjs/stylex";

import { colors, radius, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import { Actor, Cell, Message, Row } from "./GuideMarks";

const styles = stylex.create({
  focusGroup: {
    padding: space.s1,
    borderColor: colors.focus,
    borderRadius: radius.control,
    borderStyle: "solid",
    borderWidth: 1.5,
    gap: space.s1,
    backgroundColor: colors.focusWash,
    display: "flex",
  },
  mark: {
    borderRadius: radius.mark,
    borderStyle: "solid",
    borderWidth: 1.5,
    gap: space.s2,
    paddingBlock: space.s1,
    paddingInline: space.s3,
    alignItems: "center",
    display: "flex",
  },
  fault: {
    borderColor: colors.fault,
    backgroundColor: colors.faultWash,
    backgroundImage: `repeating-linear-gradient(135deg, color-mix(in srgb, ${colors.fault} 35%, transparent) 0 1px, transparent 1px 6px)`,
    color: colors.faultInk,
  },
  ghost: { borderColor: colors.lineStrong, borderStyle: "dashed", color: colors.inkMuted },
});

export const colourCards = [
  {
    sample: <Actor name="Resolver" detail="1.1.1.1" />,
    name: "Ink: structure",
    text: "Things that are there and settled. Most of a diagram is ink.",
  },
  {
    sample: <Message label="SYN" />,
    name: "Orange: happening now",
    text: "The one thing that changes in this step. Never more than one.",
  },
  {
    sample: (
      <Row>
        <span {...stylex.props(styles.focusGroup)}>
          <Cell>08</Cell>
          <Cell>09</Cell>
        </span>
        <Cell>10</Cell>
      </Row>
    ),
    name: "Blue: look here",
    text: "What the narration is talking about right now.",
  },
  {
    sample: <Actor name="OS cache" detail="hit · 240 s left" worked />,
    name: "Green: it worked",
    text: "A success, a cache hit, the fixed version.",
  },
  {
    sample: (
      <span {...stylex.props(type.tag, styles.mark, styles.fault)}>
        <span>09</span>
        <span>seen twice</span>
      </span>
    ),
    name: "Red: it's wrong",
    text: "The bug or the failure. Always hatched and named in words.",
  },
  {
    sample: (
      <span {...stylex.props(type.tag, styles.mark, styles.ghost)}>
        <span>07</span>
        <span>deleted</span>
      </span>
    ),
    name: "Dashed: not here now",
    text: "Deleted, expired, or not loaded yet.",
  },
];
