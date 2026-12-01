import * as stylex from "@stylexjs/stylex";

import { colors, radius, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import { Actor, Cell, Chip, Message, Row } from "./GuideMarks";

const styles = stylex.create({
  muted: { color: colors.inkMuted },
  boundary: {
    borderColor: colors.lineStrong,
    borderRadius: radius.frame,
    borderStyle: "dashed",
    borderWidth: 1,
    gap: space.s1,
    paddingBlock: space.s2,
    paddingInline: space.s3,
    display: "flex",
    flexDirection: "column",
  },
  centred: { alignSelf: "center" },
  track: { display: "flex", flexDirection: "column", width: 170 },
  pointer: { alignItems: "flex-end", display: "flex", flexDirection: "column" },
  stem: { backgroundColor: colors.focus, marginInlineEnd: space.s1, height: 14, width: 1.5 },
  commits: {
    alignItems: "center",
    display: "flex",
    justifyContent: "space-between",
    position: "relative",
  },
  line: {
    backgroundColor: colors.ink,
    position: "absolute",
    height: 1.5,
    left: 0,
    right: 0,
    top: "50%",
  },
  commit: {
    borderColor: colors.ink,
    borderRadius: "50%",
    borderStyle: "solid",
    borderWidth: 1.5,
    backgroundColor: colors.surface,
    boxSizing: "border-box",
    position: "relative",
    height: 12,
    width: 12,
  },
  lanes: { gap: space.s1, display: "flex", flexDirection: "column" },
  bar: { borderRadius: radius.mark, backgroundColor: colors.ink, height: 10 },
  first: { width: "26%" },
  second: { marginInlineStart: "26%", width: "48%" },
  axis: {
    color: colors.inkMuted,
    display: "flex",
    justifyContent: "space-between",
    borderTopColor: colors.inkMuted,
    borderTopStyle: "solid",
    borderTopWidth: 1,
    marginTop: space.s1,
  },
  meterHead: { color: colors.inkMuted, display: "flex", justifyContent: "space-between" },
  meterValue: { color: colors.ink },
  meter: {
    borderRadius: radius.mark,
    overflow: "hidden",
    backgroundColor: colors.line,
    display: "flex",
    height: 6,
    marginTop: space.s2,
  },
  fill: { backgroundColor: colors.ink, width: "72%" },
});

const boundary = (
  <span {...stylex.props(styles.boundary)}>
    <span {...stylex.props(type.labelSmall, styles.muted)}>Your computer</span>
    <span {...stylex.props(styles.centred)}>
      <Actor name="Browser" detail="cache" small />
    </span>
  </span>
);

const pointer = (
  <span {...stylex.props(styles.track)}>
    <span {...stylex.props(styles.pointer)}>
      <Chip tone="focus">HEAD</Chip>
      <span {...stylex.props(styles.stem)} />
    </span>
    <span {...stylex.props(styles.commits)}>
      <span {...stylex.props(styles.line)} />
      <span {...stylex.props(styles.commit)} />
      <span {...stylex.props(styles.commit)} />
      <span {...stylex.props(styles.commit)} />
    </span>
  </span>
);

const time = (
  <span {...stylex.props(styles.track)}>
    <span {...stylex.props(styles.lanes)}>
      <span {...stylex.props(styles.bar, styles.first)} />
      <span {...stylex.props(styles.bar, styles.second)} />
    </span>
    <span {...stylex.props(type.tag, styles.axis)}>
      <span>0 ms</span>
      <span>120 ms</span>
    </span>
  </span>
);

const amount = (
  <span {...stylex.props(styles.track)}>
    <span {...stylex.props(type.labelSmall, styles.meterHead)}>
      <span>Rows read</span>
      <span {...stylex.props(styles.meterValue)}>4,812</span>
    </span>
    <span {...stylex.props(styles.meter)}>
      <span {...stylex.props(styles.fill)} />
    </span>
  </span>
);

export const partCards = [
  {
    sample: <Actor name="Server" detail="example.com:443" />,
    name: "Actor",
    text: "Something that does work: a browser, a server, a process.",
  },
  {
    sample: (
      <Row>
        <Cell>09</Cell>
        <Cell>rwx</Cell>
        <Cell>0xF0</Cell>
      </Row>
    ),
    name: "Data",
    text: "A value in a cell, shown as the real value.",
  },
  {
    sample: <Message label="GET /" />,
    name: "Message",
    text: "Something sent: a request, a packet, an event. It moves along a line.",
  },
  {
    sample: boundary,
    name: "Boundary",
    text: "A dashed outline: a machine, a network, an origin.",
  },
  { sample: pointer, name: "Pointer", text: "A tag that marks a place, like HEAD or a cursor." },
  { sample: time, name: "Time", text: "An axis that events happen along, in real units." },
  {
    sample: amount,
    name: "Amount",
    text: "A bar with its number beside it: rows, tokens, seconds left.",
  },
];
