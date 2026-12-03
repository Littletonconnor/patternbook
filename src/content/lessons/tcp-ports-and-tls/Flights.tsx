"use client";

import type { MotionValue } from "motion/react";

import { Arrow } from "@/diagrams/Arrow";
import type { Tense } from "@/diagrams/Arrow";
import { Chip } from "@/diagrams/Chip";
import type { Point } from "@/diagrams/Wire";

import type { Flight } from "./handshakes";

export const FIRST_Y = 104;
export const FLIGHT = 40;

export type Lanes = {
  client: number;
  server: number;
  actor: number;
  axis: number;
  bracket: number;
  short: boolean;
};

export const wideLanes: Lanes = {
  client: 200,
  server: 600,
  actor: 176,
  axis: 184,
  bracket: 624,
  short: false,
};

export const narrowLanes: Lanes = {
  client: 64,
  server: 312,
  actor: 104,
  axis: 56,
  bracket: 320,
  short: true,
};

export function flightY(index: number) {
  return FIRST_Y + index * FLIGHT;
}

export function flightEnds(flight: Flight, index: number, lanes: Lanes): readonly [Point, Point] {
  const top = flightY(index);
  const { client, server } = lanes;
  const [from, to] = flight.toServer ? [client, server] : [server, client];
  return [
    [from, top],
    [to, top + FLIGHT],
  ];
}

const chipRole = { past: "ink", now: "signal", future: "ghost" } as const;

type FlightsProps = {
  lanes: Lanes;
  flights: readonly Flight[];
  current: number;
  landed: boolean;
  drawn: MotionValue<number>;
};

function tenseOf(index: number, current: number): Tense {
  if (index < current) {
    return "past";
  }
  return index === current ? "now" : "future";
}

export function Flights({ lanes, flights, current, landed, drawn }: FlightsProps) {
  return flights.map((flight, index) => {
    const [from, to] = flightEnds(flight, index, lanes);
    const tense = tenseOf(index, current);
    return (
      <g key={flight.label + String(index)}>
        <Arrow from={from} to={to} tense={tense} drawn={drawn} landed={landed} />
        <Chip
          x={(lanes.client + lanes.server) / 2}
          y={flightY(index) + 10}
          label={flight.label}
          role={chipRole[tense]}
        />
      </g>
    );
  });
}
