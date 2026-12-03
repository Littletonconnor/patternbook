import { expect, test } from "vitest";

import { cachesAt, empty, lookupSteps } from "./lookupSteps";

function after(at: number) {
  const first = lookupSteps(empty, 0);
  return lookupSteps(cachesAt(empty, first, first.length - 1), at);
}

test("with empty caches the lookup walks the whole hierarchy in 11 steps", () => {
  const steps = lookupSteps(empty, 0);
  expect(steps).toHaveLength(11);
  expect(steps.at(-1)).toMatchObject({ net: 4, ms: 112 });
});

test("the walk fills every cache: the browser for 60 s, the others for 300 s", () => {
  const steps = lookupSteps(empty, 0);
  expect(cachesAt(empty, steps, steps.length - 1)).toEqual({ browser: 60, os: 300, resolver: 300 });
});

test("caches fill only once the answer has passed through them", () => {
  const steps = lookupSteps(empty, 0);
  expect(cachesAt(empty, steps, 8)).toEqual({ browser: 0, os: 0, resolver: 300 });
});

test("within a minute the browser cache answers in one step with no network", () => {
  const steps = after(30);
  expect(steps).toHaveLength(1);
  expect(steps[0]).toMatchObject({ hit: "browser", net: 0, ms: 0 });
});

test("after a minute the OS cache answers, and the browser keeps a copy", () => {
  const steps = after(60);
  expect(steps.map((step) => step.hit).filter(Boolean)).toEqual(["os"]);
  expect(steps.at(-1)).toMatchObject({ net: 0, fill: { browser: 120 } });
});

test("after five minutes every cache has expired and the full walk runs again", () => {
  expect(after(300)).toHaveLength(11);
});

test("the browser never keeps a record longer than the cache it came from", () => {
  const caches = { browser: 0, os: 0, resolver: 100 };
  const steps = lookupSteps(caches, 90);
  expect(cachesAt(caches, steps, steps.length - 1)).toEqual({
    browser: 100,
    os: 100,
    resolver: 100,
  });
});
