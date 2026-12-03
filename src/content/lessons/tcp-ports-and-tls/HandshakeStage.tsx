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
import { flightEnds, flightY, Flights, FLIGHT, narrowLanes, wideLanes } from "./Flights";
import type { Lanes } from "./Flights";
import { protocols } from "./handshakes";
import type { HandshakeStep, Protocol } from "./handshakes";

const styles = stylex.create({
  lifeline: { stroke: colors.ink, strokeWidth: 1.5 },
  tick: { stroke: colors.lineStrong, strokeWidth: 1 },
  band: { strokeWidth: 0 },
});

function axisLabel(trip: number, rtt: number, short: boolean) {
  if (trip === 0) {
    return "0 ms";
  }
  return short ? `${trip * rtt} ms` : `${trip} RTT · ${trip * rtt} ms`;
}

function Axis({ lanes, count, rtt }: { lanes: Lanes; count: number; rtt: number }) {
  return Array.from({ length: count / 2 + 1 }, (_, trip) => (
    <g key={trip}>
      <line
        x1={lanes.axis}
        x2={lanes.client}
        y1={flightY(trip * 2)}
        y2={flightY(trip * 2)}
        {...stylex.props(styles.tick)}
      />
      <text
        x={lanes.axis - 8}
        y={flightY(trip * 2) + 4}
        textAnchor="end"
        {...stylex.props(type.tag, text.muted)}
      >
        {axisLabel(trip, rtt, lanes.short)}
      </text>
    </g>
  ));
}

function Band({
  lanes,
  protocol,
  count,
  shown,
  cut,
}: {
  lanes: Lanes;
  protocol: Protocol;
  count: number;
  shown: boolean;
  cut: boolean;
}) {
  const hatch = useHatch();
  const { from, plain } = protocols[protocol].band;
  const y = flightY(from);
  const height = (count - from) * FLIGHT;
  const { client, server } = lanes;
  return (
    <motion.g initial={false} animate={{ opacity: shown ? 1 : 0 }} transition={slide(cut)}>
      <rect
        x={client}
        y={y}
        width={server - client}
        height={height}
        {...stylex.props(styles.band, shape[plain ? "fault" : "focus"])}
      />
      {plain && <rect x={client} y={y} width={server - client} height={height} fill={hatch} />}
      <text
        x={lanes.short ? server - 10 : client + 10}
        y={lanes.short ? y + height - 8 : y + 16}
        textAnchor={lanes.short ? "end" : "start"}
        {...stylex.props(type.labelSmall, text[plain ? "fault" : "focus"])}
      >
        {plain ? "plain text" : "encrypted"}
      </text>
    </motion.g>
  );
}

type SceneProps = {
  timeline: Timeline<HandshakeStep>;
  protocol: Protocol;
  rtt: number;
  lanes: Lanes;
};

function Scene({ timeline, protocol, rtt, lanes }: SceneProps) {
  const drawn = useProgress(timeline);
  const { flights, port, band } = protocols[protocol];
  const current = timeline.step.flight ?? -1;
  const flight = flights[current];
  const shown = (timeline.landedStep.flight ?? -1) >= band.from;
  const { client, server, actor } = lanes;
  return (
    <>
      <Band
        lanes={lanes}
        protocol={protocol}
        count={flights.length}
        shown={shown}
        cut={timeline.cut}
      />
      <line x1={client} x2={client} y1={80} y2={456} {...stylex.props(styles.lifeline)} />
      <line x1={server} x2={server} y1={80} y2={456} {...stylex.props(styles.lifeline)} />
      <Actor
        x={client - actor / 2}
        y={24}
        width={actor}
        height={56}
        name="Client"
        detail="port 52814"
      />
      <Actor x={server - actor / 2} y={24} width={actor} height={56} name="Server" detail={port} />
      <Axis lanes={lanes} count={flights.length} rtt={rtt} />
      <Brackets
        lanes={lanes}
        flights={flights}
        reached={timeline.landedStep.flight ?? -1}
        rtt={rtt}
      />
      <Flights
        lanes={lanes}
        flights={flights}
        current={current}
        landed={timeline.landed === timeline.index}
        drawn={drawn}
      />
      <Message timeline={timeline} hop={flight && flightEnds(flight, current, lanes)} label="" />
    </>
  );
}

type StageProps = { timeline: Timeline<HandshakeStep>; protocol: Protocol; rtt: number };

export function HandshakeStage({ timeline, protocol, rtt }: StageProps) {
  const scene = { timeline, protocol, rtt };
  return (
    <Stage
      height={480}
      label="Client and server with time running down between them. Each message is a diagonal line across the network."
      cut={timeline.cut}
      narrow={{ height: 480, children: <Scene {...scene} lanes={narrowLanes} /> }}
    >
      <Scene {...scene} lanes={wideLanes} />
    </Stage>
  );
}
