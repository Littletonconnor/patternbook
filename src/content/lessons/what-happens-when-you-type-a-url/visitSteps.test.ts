import { expect, test } from "vitest";

import { roundTrips, scenarios } from "./visitSteps";

test("a first visit spends four round trips before the page paints", () => {
  const { steps } = scenarios.first;
  expect(roundTrips(steps, steps.length - 1)).toBe(4);
  expect(steps.at(-1)?.at).toBe(300);
});

test("a repeat visit skips DNS and both handshakes: one round trip", () => {
  const { steps, rows } = scenarios.repeat;
  expect(roundTrips(steps, steps.length - 1)).toBe(1);
  expect(rows.filter((row) => "skip" in row).map((row) => row.name)).toEqual(["DNS", "TCP", "TLS"]);
});

test("time only moves forward, step by step", () => {
  for (const { steps } of Object.values(scenarios)) {
    const times = steps.map((step) => step.at);
    expect(times).toEqual(times.toSorted((a, b) => a - b));
  }
});
