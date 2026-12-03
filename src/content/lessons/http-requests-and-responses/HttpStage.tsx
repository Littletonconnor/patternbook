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

type Side = "request" | "response";

type Layout = {
  height: number;
  cards: Record<Side, Point>;
  wire: readonly [Point, Point];
  note: { y: number; x: Record<Side | "middle", number> };
};

const wide: Layout = {
  height: 480,
  cards: { request: [32, 88], response: [408, 88] },
  wire: [
    [112, 53],
    [688, 53],
  ],
  note: { y: 344, x: { request: 32, response: 408, middle: 220 } },
};

const narrow: Layout = {
  height: 720,
  cards: { request: [20, 88], response: [20, 344] },
  wire: [
    [100, 53],
    [300, 53],
  ],
  note: { y: 600, x: { request: 20, response: 20, middle: 20 } },
};

function windowBox(step: ExchangeStep, lines: readonly Line[], layout: Layout) {
  const rows = lines.flatMap((line, index) => (line.part === step.part ? [index] : []));
  const first = rows[0] ?? 0;
  const count = rows.length || 1;
  const [x, y] = layout.cards[step.side ?? "request"];
  return { x: x + 8, y: y + LINES_TOP + first * LINE - 2, height: count * LINE + 4 };
}

function hopOf(step: ExchangeStep, wire: Layout["wire"]): readonly [Point, Point] | undefined {
  if (step.sent === "request") {
    return wire;
  }
  return step.sent === "response" ? [wire[1], wire[0]] : undefined;
}

type StageProps = { timeline: Timeline<ExchangeStep>; example: Example };

type WindowProps = {
  step: ExchangeStep;
  lines: readonly Line[];
  shown: boolean;
  cut: boolean;
  layout: Layout;
};

function FocusWindow({ step, lines, shown, cut, layout }: WindowProps) {
  const visible = step.side !== undefined && shown;
  return (
    <motion.rect
      width={CARD_WIDTH - 16}
      rx={6}
      initial={false}
      animate={{ ...windowBox(step, lines, layout), opacity: visible ? 1 : 0 }}
      transition={slide(cut)}
      fillOpacity={0.35}
      {...stylex.props(styles.window, shape.focus)}
    />
  );
}

type NoteProps = {
  step: ExchangeStep;
  note: readonly [string, string] | undefined;
  cut: boolean;
  at: Layout["note"];
};

function Note({ step, note, cut, at }: NoteProps) {
  return (
    <motion.foreignObject
      y={at.y}
      width={CARD_WIDTH}
      height={112}
      initial={false}
      animate={{ x: at.x[step.side ?? "middle"], opacity: note ? 1 : 0 }}
      transition={slide(cut)}
    >
      <p {...stylex.props(type.small, styles.note)}>
        <span {...stylex.props(type.labelSmall, styles.title)}>{note?.[0]}</span>
        {note?.[1]}
      </p>
    </motion.foreignObject>
  );
}

function focusOn(step: ExchangeStep, side: Side) {
  return step.side === side ? step.part : undefined;
}

type SceneProps = StageProps & { layout: Layout };

function Scene({ timeline, example, layout }: SceneProps) {
  const exchange = exchanges[example];
  const { step, cut } = timeline;
  const answered = timeline.landed >= 5;
  const lines = step.side === "response" ? exchange.response : exchange.request;
  const received = answered ? `${responseBytes(example)} bytes` : "waiting";
  const { cards, wire } = layout;
  return (
    <>
      <Wire from={wire[0]} to={wire[1]} />
      <Actor x={wire[0][0] - 80} y={wire[0][1] - 15} width={80} height={30} name="Browser" />
      <Actor x={wire[1][0]} y={wire[1][1] - 15} width={80} height={30} name="Server" />
      <TextCard
        x={cards.request[0]}
        y={cards.request[1]}
        title={`Request · ${byteCount(exchange.request)} bytes`}
        lines={exchange.request}
        shown={timeline.index >= 1}
        focus={focusOn(step, "request")}
        tone={exchange.tone}
        cut={cut}
      />
      <TextCard
        x={cards.response[0]}
        y={cards.response[1]}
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
        layout={layout}
      />
      <Note step={step} note={exchange.notes[timeline.index - 1]} cut={cut} at={layout.note} />
      <Message timeline={timeline} hop={hopOf(step, wire)} label={step.sent ?? ""} />
    </>
  );
}

export function HttpStage({ timeline, example }: StageProps) {
  return (
    <Stage
      height={wide.height}
      label="An HTTP request and response as the plain text that crosses the network, read one part at a time."
      cut={timeline.cut}
      narrow={{
        height: narrow.height,
        children: <Scene timeline={timeline} example={example} layout={narrow} />,
      }}
    >
      <Scene timeline={timeline} example={example} layout={wide} />
    </Stage>
  );
}
