import { timing } from "@/tokens/timing";

export type Step = { say: string; at?: number };

export type Pace = { kind: "even" } | { kind: "time"; msPerUnit: number; min: number };

export const speeds = [0.5, 1, 2, 4] as const;

export type Speed = (typeof speeds)[number];

export function nextSpeed(speed: Speed): Speed {
  return speeds[(speeds.indexOf(speed) + 1) % speeds.length] ?? 1;
}

export function clampStep(index: number, count: number) {
  return Math.max(0, Math.min(count - 1, Math.round(index)));
}

export function stepTime(steps: readonly Step[], index: number) {
  return steps[index]?.at ?? index;
}

export function timeAt(steps: readonly Step[], position: number) {
  const below = Math.floor(position);
  const fraction = position - below;
  const from = stepTime(steps, below);
  if (fraction === 0) {
    return from;
  }
  return from + (stepTime(steps, below + 1) - from) * fraction;
}

export function stepProgress(position: number, index: number) {
  return Math.max(0, Math.min(1, position - index + 1));
}

export function stepDuration(steps: readonly Step[], target: number, pace: Pace) {
  if (pace.kind === "even") {
    return timing.travel;
  }
  const gap = Math.max(0, stepTime(steps, target) - stepTime(steps, target - 1));
  return Math.max(pace.min, gap * pace.msPerUnit);
}

export function tickPositions(steps: readonly Step[], pace: Pace) {
  const last = steps.length - 1;
  if (last <= 0) {
    return [0];
  }
  if (pace.kind === "even") {
    return steps.map((_, index) => index / last);
  }
  const start = stepTime(steps, 0);
  const span = stepTime(steps, last) - start || 1;
  return steps.map((_, index) => (stepTime(steps, index) - start) / span);
}
