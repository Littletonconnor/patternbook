"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";
import type { KeyboardEvent, PointerEvent } from "react";

import { colors, motion as timing } from "@/tokens/tokens.stylex";

import { tickPositions } from "./clock";
import type { Step } from "./clock";
import { useDerived } from "./useDerived";
import type { Timeline } from "./useTimeline";

const styles = stylex.create({
  scrubber: {
    alignItems: "center",
    cursor: "pointer",
    display: "flex",
    flexGrow: 1,
    outlineColor: colors.focus,
    outlineOffset: 4,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    position: "relative",
    touchAction: "none",
    height: 28,
    minWidth: 80,
  },
  track: { insetInline: 0, backgroundColor: colors.line, position: "absolute", height: 2 },
  fill: { backgroundColor: colors.ink, display: "block", height: 2, width: "100%" },
  tickAt: (left: string) => ({ left }),
  tick: {
    backgroundColor: colors.lineStrong,
    position: "absolute",
    transform: "translateX(-50%)",
    height: 8,
    width: 1.5,
  },
  passed: { backgroundColor: colors.ink },
  thumb: {
    borderColor: colors.ink,
    borderRadius: "50%",
    borderStyle: "solid",
    borderWidth: 1.5,
    backgroundColor: colors.surfaceRaised,
    display: "block",
    transform: "translateX(-50%)",
    transitionDuration: timing.press,
    transitionProperty: "scale",
    transitionTimingFunction: timing.easeOut,
    height: 12,
    width: 12,
  },
});

function along(ticks: readonly number[], position: number) {
  const below = Math.floor(position);
  const from = ticks[below] ?? 1;
  const to = ticks[below + 1] ?? from;
  return from + (to - from) * (position - below);
}

function nearest(ticks: readonly number[], fraction: number) {
  let best = 0;
  ticks.forEach((tick, index) => {
    if (Math.abs(tick - fraction) < Math.abs((ticks[best] ?? 0) - fraction)) {
      best = index;
    }
  });
  return best;
}

const keySteps: Record<string, (index: number, last: number) => number> = {
  ArrowLeft: (index) => index - 1,
  ArrowDown: (index) => index - 1,
  ArrowRight: (index) => index + 1,
  ArrowUp: (index) => index + 1,
  Home: () => 0,
  End: (_, last) => last,
};

export function Scrubber<S extends Step>({ timeline }: { timeline: Timeline<S> }) {
  const ticks = tickPositions(timeline.steps, timeline.pace);
  const last = timeline.steps.length - 1;
  const left = useDerived(timeline.position, (p) => `${along(ticks, p) * 100}%`);
  const seekTo = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    timeline.seek(nearest(ticks, (event.clientX - box.left) / box.width));
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const move = keySteps[event.key];
    if (move) {
      event.preventDefault();
      event.stopPropagation();
      timeline.seek(move(timeline.index, last));
    }
  };
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Step"
      aria-valuemin={1}
      aria-valuemax={last + 1}
      aria-valuenow={timeline.index + 1}
      aria-valuetext={`Step ${timeline.index + 1} of ${last + 1}`}
      onKeyDown={onKeyDown}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        seekTo(event);
      }}
      onPointerMove={(event) => event.buttons === 1 && seekTo(event)}
      {...stylex.props(styles.scrubber)}
    >
      <span {...stylex.props(styles.track)} />
      <motion.span style={{ position: "absolute", left: 0, width: left }}>
        <span {...stylex.props(styles.fill)} />
      </motion.span>
      {ticks.map((tick, index) => (
        <span
          key={`${index}-${tick}`}
          {...stylex.props(
            styles.tick,
            styles.tickAt(`${tick * 100}%`),
            index <= timeline.index && styles.passed,
          )}
        />
      ))}
      <motion.span style={{ position: "absolute", left }}>
        <span {...stylex.props(styles.thumb)} />
      </motion.span>
    </div>
  );
}
