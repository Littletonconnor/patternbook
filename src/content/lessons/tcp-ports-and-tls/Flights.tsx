"use client";

import type { MotionValue } from "motion/react";

import { Arrow } from "@/diagrams/Arrow";
import type { Tense } from "@/diagrams/Arrow";
import { Chip } from "@/diagrams/Chip";
import type { Point } from "@/diagrams/Wire";

import type { Flight } from "./handshakes";

export const CLIENT_X = 200;
export const SERVER_X = 600;
export const FIRST_Y = 104;
export const FLIGHT = 40;

export function flightY(index: number) {
  return FIRST_Y + index * FLIGHT;
}

export function flightEnds(flight: Flight, index: number): readonly [Point, Point] {
  const top = flightY(index);
  const [from, to] = flight.toServer ? [CLIENT_X, SERVER_X] : [SERVER_X, CLIENT_X];
  return [
    [from, top],
    [to, top + FLIGHT],
  ];
}

const chipRole = { past: "ink", now: "signal", future: "ghost" } as const;

type FlightsProps = {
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

export function Flights({ flights, current, landed, drawn }: FlightsProps) {
  return flights.map((flight, index) => {
    const [from, to] = flightEnds(flight, index);
    const tense = tenseOf(index, current);
    return (
      <g key={flight.label + String(index)}>
        <Arrow from={from} to={to} tense={tense} drawn={drawn} landed={landed} />
        <Chip
          x={(CLIENT_X + SERVER_X) / 2}
          y={flightY(index) + 10}
          label={flight.label}
          role={chipRole[tense]}
        />
      </g>
    );
  });
}
