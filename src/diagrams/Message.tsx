"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";

import { Chip } from "./Chip";
import type { Step } from "./clock";
import { solid } from "./roles";
import { useTravel } from "./useDerived";
import type { Timeline } from "./useTimeline";
import type { Point } from "./Wire";

const styles = stylex.create({ halo: { opacity: 0.18 } });

type MessageProps<S extends Step> = {
  timeline: Timeline<S>;
  hop: readonly [Point, Point] | undefined;
  label: string;
};

const nowhere: readonly [Point, Point] = [
  [0, 0],
  [0, 0],
];

export function Message<S extends Step>({ timeline, hop, label }: MessageProps<S>) {
  const [from, to] = hop ?? nowhere;
  const { x, y } = useTravel(timeline, from, to);
  if (!hop) {
    return null;
  }
  return (
    <motion.g style={{ x, y }}>
      <circle r={10} {...stylex.props(solid.signal, styles.halo)} />
      <circle r={6} {...stylex.props(solid.signal)} />
      {label !== "" && <Chip x={0} y={-36} label={label} />}
    </motion.g>
  );
}
