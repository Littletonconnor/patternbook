import fc from "fast-check";
import { expect, test } from "vitest";

import { clampStep, nextSpeed, stepDuration, stepProgress, tickPositions, timeAt } from "./clock";

const steps = [
  { say: "a", at: 0 },
  { say: "b", at: 20 },
  { say: "c", at: 60 },
];

test("speed cycles through 0.5, 1, 2 and 4, then back", () => {
  expect([nextSpeed(0.5), nextSpeed(1), nextSpeed(2), nextSpeed(4)]).toEqual([1, 2, 4, 0.5]);
});

test("a step index always lands inside the list", () => {
  fc.assert(
    fc.property(fc.integer({ min: -50, max: 50 }), fc.integer({ min: 1, max: 20 }), (i, n) => {
      const clamped = clampStep(i, n);
      expect(clamped).toBeGreaterThanOrEqual(0);
      expect(clamped).toBeLessThan(n);
    }),
  );
});

test("the clock reads each step's time, and moves linearly between steps", () => {
  expect(timeAt(steps, 0)).toBe(0);
  expect(timeAt(steps, 1)).toBe(20);
  expect(timeAt(steps, 1.5)).toBe(40);
  expect(timeAt(steps, 2)).toBe(60);
});

test("steps without a time count as their index", () => {
  expect(timeAt([{ say: "a" }, { say: "b" }], 0.25)).toBe(0.25);
});

test("progress runs from 0 as a step starts to 1 when it lands", () => {
  expect(stepProgress(1, 2)).toBe(0);
  expect(stepProgress(1.25, 2)).toBe(0.25);
  expect(stepProgress(2, 2)).toBe(1);
  expect(stepProgress(0, 0)).toBe(1);
});

test("even pacing gives every step the travel time", () => {
  expect(stepDuration(steps, 2, { kind: "even" })).toBe(700);
});

test("time pacing makes a step last in proportion to its gap", () => {
  const pace = { kind: "time", msPerUnit: 10, min: 250 } as const;
  expect(stepDuration(steps, 1, pace)).toBe(250);
  expect(stepDuration(steps, 2, pace)).toBe(400);
});

test("ticks sit evenly, or at the step's real time", () => {
  expect(tickPositions(steps, { kind: "even" })).toEqual([0, 0.5, 1]);
  expect(tickPositions(steps, { kind: "time", msPerUnit: 1, min: 0 })).toEqual([0, 1 / 3, 1]);
  expect(tickPositions([{ say: "only" }], { kind: "even" })).toEqual([0]);
});
