"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";

import { Actor } from "@/diagrams/Actor";
import { Message } from "@/diagrams/Message";
import { shape, text } from "@/diagrams/roles";
import { Stage, useHatch } from "@/diagrams/Stage";
import { slide } from "@/diagrams/transitions";
import { useProgress } from "@/diagrams/useDerived";
import type { Timeline } from "@/diagrams/useTimeline";
import { colors } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import { Brackets } from "./Brackets";
import { CLIENT_X, flightEnds, flightY, Flights, FLIGHT, SERVER_X } from "./Flights";
import { protocols } from "./handshakes";
import type { HandshakeStep, Protocol } from "./handshakes";

const styles = stylex.create({
  lifeline: { stroke: colors.ink, strokeWidth: 1.5 },
  tick: { stroke: colors.lineStrong, strokeWidth: 1 },
  band: { strokeWidth: 0 },
});

function Axis({ count, rtt }: { count: number; rtt: number }) {
  return Array.from({ length: count / 2 + 1 }, (_, trip) => (
    <g key={trip}>
      <line
        x1={184}
        x2={CLIENT_X}
        y1={flightY(trip * 2)}
        y2={flightY(trip * 2)}
        {...stylex.props(styles.tick)}
      />
      <text
        x={176}
        y={flightY(trip * 2) + 4}
        textAnchor="end"
        {...stylex.props(type.tag, text.muted)}
      >
        {trip === 0 ? "0 ms" : `${trip} RTT · ${trip * rtt} ms`}
      </text>
    </g>
  ));
}

function Band({
  protocol,
  count,
  shown,
  cut,
}: {
  protocol: Protocol;
  count: number;
  shown: boolean;
  cut: boolean;
}) {
  const hatch = useHatch();
  const { from, plain } = protocols[protocol].band;
  const y = flightY(from);
  const height = (count - from) * FLIGHT;
  return (
    <motion.g initial={false} animate={{ opacity: shown ? 1 : 0 }} transition={slide(cut)}>
      <rect
        x={CLIENT_X}
        y={y}
        width={SERVER_X - CLIENT_X}
        height={height}
        {...stylex.props(styles.band, shape[plain ? "fault" : "focus"])}
      />
      {plain && (
        <rect x={CLIENT_X} y={y} width={SERVER_X - CLIENT_X} height={height} fill={hatch} />
      )}
      <text
        x={CLIENT_X + 10}
        y={y + 16}
        {...stylex.props(type.labelSmall, text[plain ? "fault" : "focus"])}
      >
        {plain ? "plain text" : "encrypted"}
      </text>
    </motion.g>
  );
}

type StageProps = { timeline: Timeline<HandshakeStep>; protocol: Protocol; rtt: number };

export function HandshakeStage({ timeline, protocol, rtt }: StageProps) {
  const drawn = useProgress(timeline);
  const { flights, port, band } = protocols[protocol];
  const current = timeline.step.flight ?? -1;
  const flight = flights[current];
  const shown = (timeline.landedStep.flight ?? -1) >= band.from;
  return (
    <Stage
      height={480}
      label="Client and server with time running down between them. Each message is a diagonal line across the network."
      cut={timeline.cut}
    >
      <Band protocol={protocol} count={flights.length} shown={shown} cut={timeline.cut} />
      <line x1={CLIENT_X} x2={CLIENT_X} y1={80} y2={456} {...stylex.props(styles.lifeline)} />
      <line x1={SERVER_X} x2={SERVER_X} y1={80} y2={456} {...stylex.props(styles.lifeline)} />
      <Actor x={CLIENT_X - 88} y={24} width={176} height={56} name="Client" detail="port 52814" />
      <Actor x={SERVER_X - 88} y={24} width={176} height={56} name="Server" detail={port} />
      <Axis count={flights.length} rtt={rtt} />
      <Brackets flights={flights} reached={timeline.landedStep.flight ?? -1} rtt={rtt} />
      <Flights
        flights={flights}
        current={current}
        landed={timeline.landed === timeline.index}
        drawn={drawn}
      />
      <Message timeline={timeline} hop={flight && flightEnds(flight, current)} label="" />
    </Stage>
  );
}
