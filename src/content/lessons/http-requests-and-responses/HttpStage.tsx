"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";

import { Actor } from "@/diagrams/Actor";
import { Message } from "@/diagrams/Message";
import { shape } from "@/diagrams/roles";
import { Stage } from "@/diagrams/Stage";
import { slide } from "@/diagrams/transitions";
import type { Timeline } from "@/diagrams/useTimeline";
import type { Point } from "@/diagrams/Wire";
import { Wire } from "@/diagrams/Wire";
import { colors, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import { byteCount, exchanges, responseBytes } from "./exchanges";
import type { Example, ExchangeStep, Line } from "./exchanges";
import { CARD_WIDTH, LINE, LINES_TOP, TextCard } from "./TextCard";

const styles = stylex.create({
  window: { strokeWidth: 1.5, pointerEvents: "none" },
  note: { margin: 0, color: colors.ink },
  title: { color: colors.focusInk, display: "block", marginBottom: space.s1 },
});

const cardX = { request: 32, response: 408 } as const;
const wire: readonly [Point, Point] = [
  [112, 29],
  [688, 29],
];

function windowBox(step: ExchangeStep, lines: readonly Line[]) {
  const rows = lines.flatMap((line, index) => (line.part === step.part ? [index] : []));
  const first = rows[0] ?? 0;
  const count = rows.length || 1;
  return {
    x: cardX[step.side ?? "request"] + 8,
    y: LINES_TOP + first * LINE - 2,
    height: count * LINE + 4,
  };
}

function noteX(step: ExchangeStep) {
  if (step.side) {
    return cardX[step.side];
  }
  return (cardX.request + cardX.response) / 2;
}

function hopOf(step: ExchangeStep): readonly [Point, Point] | undefined {
  if (step.sent === "request") {
    return wire;
  }
  return step.sent === "response" ? [wire[1], wire[0]] : undefined;
}

type StageProps = { timeline: Timeline<ExchangeStep>; example: Example };

type WindowProps = { step: ExchangeStep; lines: readonly Line[]; shown: boolean; cut: boolean };

function FocusWindow({ step, lines, shown, cut }: WindowProps) {
  const visible = step.side !== undefined && shown;
  return (
    <motion.rect
      width={CARD_WIDTH - 16}
      rx={6}
      initial={false}
      animate={{ ...windowBox(step, lines), opacity: visible ? 1 : 0 }}
      transition={slide(cut)}
      fillOpacity={0.35}
      {...stylex.props(styles.window, shape.focus)}
    />
  );
}

type NoteProps = { step: ExchangeStep; note: readonly [string, string] | undefined; cut: boolean };

function Note({ step, note, cut }: NoteProps) {
  return (
    <motion.foreignObject
      y={320}
      width={CARD_WIDTH}
      height={112}
      initial={false}
      animate={{ x: noteX(step), opacity: note ? 1 : 0 }}
      transition={slide(cut)}
    >
      <p {...stylex.props(type.small, styles.note)}>
        <span {...stylex.props(type.labelSmall, styles.title)}>{note?.[0]}</span>
        {note?.[1]}
      </p>
    </motion.foreignObject>
  );
}

function focusOn(step: ExchangeStep, side: "request" | "response") {
  return step.side === side ? step.part : undefined;
}

export function HttpStage({ timeline, example }: StageProps) {
  const exchange = exchanges[example];
  const { step, cut } = timeline;
  const answered = timeline.landed >= 5;
  const lines = step.side === "response" ? exchange.response : exchange.request;
  const received = answered ? `${responseBytes(example)} bytes` : "waiting";
  return (
    <Stage
      height={448}
      label="An HTTP request and response as the plain text that crosses the network, read one part at a time."
      cut={cut}
    >
      <Wire from={wire[0]} to={wire[1]} />
      <Actor x={32} y={14} width={80} height={30} name="Browser" />
      <Actor x={688} y={14} width={80} height={30} name="Server" />
      <TextCard
        x={cardX.request}
        title={`Request · ${byteCount(exchange.request)} bytes`}
        lines={exchange.request}
        shown={timeline.index >= 1}
        focus={focusOn(step, "request")}
        tone={exchange.tone}
        cut={cut}
      />
      <TextCard
        x={cardX.response}
        title={`Response · ${received}`}
        lines={exchange.response}
        shown={answered}
        focus={focusOn(step, "response")}
        tone={exchange.tone}
        cut={cut}
      />
      <FocusWindow
        step={step}
        lines={lines}
        shown={step.side === "request" || answered}
        cut={cut}
      />
      <Note step={step} note={exchange.notes[timeline.index - 1]} cut={cut} />
      <Message timeline={timeline} hop={hopOf(step)} label={step.sent ?? ""} />
    </Stage>
  );
}
