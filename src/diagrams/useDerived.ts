"use client";

import { cubicBezier, useMotionValue } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useLayoutEffect, useRef } from "react";

import { ease } from "@/tokens/timing";

import { stepProgress, timeAt } from "./clock";
import type { Step } from "./clock";
import type { Timeline } from "./useTimeline";

type Point = readonly [number, number];

export const easeInOut = cubicBezier(...ease.inOut);

export function useDerived<T>(source: MotionValue<number>, derive: (value: number) => T) {
  const output = useMotionValue(derive(source.get()));
  const latest = useRef(derive);
  useLayoutEffect(() => {
    latest.current = derive;
    output.set(derive(source.get()));
  });
  useEffect(
    () => source.on("change", (value) => output.set(latest.current(value))),
    [source, output],
  );
  return output;
}

export function useClockTime<S extends Step>(timeline: Timeline<S>) {
  const { steps } = timeline;
  return useDerived(timeline.position, (position) => timeAt(steps, position));
}

export function useProgress<S extends Step>(timeline: Timeline<S>) {
  const { index } = timeline;
  return useDerived(timeline.position, (position) => easeInOut(stepProgress(position, index)));
}

export function useTravel<S extends Step>(timeline: Timeline<S>, from: Point, to: Point) {
  const { index } = timeline;
  const along = (position: number) => easeInOut(stepProgress(position, index));
  const x = useDerived(timeline.position, (p) => from[0] + (to[0] - from[0]) * along(p));
  const y = useDerived(timeline.position, (p) => from[1] + (to[1] - from[1]) * along(p));
  return { x, y };
}
