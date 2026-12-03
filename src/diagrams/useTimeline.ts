"use client";

import { animate, useMotionValue, useReducedMotion } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

import { timing } from "@/tokens/timing";

import { clampStep, nextSpeed, stepDuration } from "./clock";
import type { Pace, Speed, Step } from "./clock";

export type Steps<S extends Step> = readonly [S, ...S[]];

type Clock = {
  index: number;
  landed: number;
  cut: boolean;
  playing: boolean;
  kick: boolean;
  speed: Speed;
};

export type Timeline<S extends Step> = {
  steps: Steps<S>;
  pace: Pace;
  index: number;
  landed: number;
  step: S;
  landedStep: S;
  position: MotionValue<number>;
  cut: boolean;
  playing: boolean;
  speed: Speed;
  forward: () => void;
  back: () => void;
  seek: (index: number) => void;
  reset: () => void;
  restart: () => void;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  cycleSpeed: () => void;
};

type Engine = {
  steps: readonly Step[];
  pace: Pace;
  clock: Clock;
  reduced: boolean;
  position: MotionValue<number>;
  setClock: Dispatch<SetStateAction<Clock>>;
};

const even: Pace = { kind: "even" };
const stopped = { cut: true, playing: false, kick: false };
const initial: Clock = { index: 0, landed: 0, speed: 1, ...stopped };

type Loop = { advance: () => void; stop: () => void };

function usePlayLoop(clock: Clock, count: number, loop: Loop) {
  const latest = useRef(loop);
  useEffect(() => {
    latest.current = loop;
  });
  const done = clock.playing && Math.min(clock.landed, clock.index) >= count - 1;
  useEffect(() => {
    if (done) {
      latest.current.stop();
    }
  }, [done]);
  useEffect(() => {
    if (!clock.playing || clock.landed !== clock.index || clock.index >= count - 1) {
      return undefined;
    }
    const wait = clock.kick ? timing.start : timing.dwell / clock.speed;
    const id = setTimeout(() => latest.current.advance(), wait);
    return () => clearTimeout(id);
  }, [clock, count]);
}

function controls({ steps, pace, clock, reduced, position, setClock }: Engine) {
  const count = steps.length;
  const index = clampStep(clock.index, count);
  const halt = () => position.stop();
  const cutTo = (target: number, playing = false) => {
    halt();
    const next = clampStep(target, count);
    position.set(next);
    setClock((now) => ({ ...now, ...stopped, playing, kick: playing, index: next, landed: next }));
  };
  const advance = () => {
    const target = index + 1;
    if (target >= count) {
      setClock((now) => ({ ...now, playing: false }));
      return;
    }
    halt();
    position.set(index);
    setClock((now) => ({ ...now, index: target, cut: reduced, kick: false }));
    animate(position, target, {
      duration: reduced ? 0 : stepDuration(steps, target, pace) / clock.speed / 1000,
      ease: "linear",
      onComplete: () => setClock((now) => ({ ...now, landed: target })),
    });
  };
  const atEnd = Math.min(clock.index, clock.landed) >= count - 1;
  const pause = () => setClock((now) => ({ ...now, playing: false }));
  const play = () => (atEnd ? cutTo(0, true) : setClock((now) => ({ ...now, playing: true })));
  return { index, cutTo, advance, pause, play };
}

export function useTimeline<S extends Step>(steps: Steps<S>, pace: Pace = even): Timeline<S> {
  const reduced = useReducedMotion() ?? false;
  const position = useMotionValue(0);
  const [clock, setClock] = useState<Clock>(initial);
  const engine = { steps, pace, clock, reduced, position, setClock };
  const { index, cutTo, advance, pause, play } = controls(engine);
  usePlayLoop(clock, steps.length, { advance, stop: pause });
  useEffect(() => () => position.stop(), [position]);
  return {
    steps,
    pace,
    index,
    landed: clampStep(clock.landed, steps.length),
    step: steps[index] ?? steps[0],
    landedStep: steps[clampStep(clock.landed, steps.length)] ?? steps[0],
    position,
    cut: clock.cut,
    playing: clock.playing,
    speed: clock.speed,
    forward: () => {
      pause();
      advance();
    },
    back: () => cutTo(index - 1),
    seek: (target) => cutTo(target),
    reset: () => cutTo(0),
    restart: () => cutTo(0, true),
    play,
    pause,
    toggle: () => (clock.playing ? pause() : play()),
    cycleSpeed: () => setClock((now) => ({ ...now, speed: nextSpeed(now.speed) })),
  };
}
