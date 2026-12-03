import { expect, test } from "vitest";

import { loads, parserLine, parserWaited, stepAtTime } from "./loads";

test("a plain script blocks the parser for 140 ms, defer not at all, async for 40 ms", () => {
  expect(parserWaited(loads.block.segments, 300)).toBe(140);
  expect(parserWaited(loads.defer.segments, 300)).toBe(0);
  expect(parserWaited(loads.async.segments, 300)).toBe(40);
});

test("defer and async paint 90 ms sooner than a plain script", () => {
  expect(loads.block.firstPaint - loads.defer.firstPaint).toBe(90);
  expect(loads.async.firstPaint).toBe(loads.defer.firstPaint);
});

test("while blocked, the parser stays on the script line", () => {
  expect(parserLine(loads.block.segments, 20)).toBe(3);
  expect(parserLine(loads.block.segments, 100)).toBe(3);
  expect(parserLine(loads.block.segments, 280)).toBe(10);
});

test("switching how the script loads keeps the same moment in time", () => {
  expect(stepAtTime(loads.defer.steps, 100)).toBe(4);
  expect(loads.defer.steps[4]?.at).toBe(95);
  expect(stepAtTime(loads.block.steps, 0)).toBe(0);
});

test("every scenario has the same number of steps, so the scrubber keeps its shape", () => {
  const counts = new Set(Object.values(loads).map(({ steps }) => steps.length));
  expect(counts.size).toBe(1);
});
