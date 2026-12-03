import { expect, test } from "vitest";

import { easeInOut } from "./useDerived";

test("the ease starts at 0, ends at 1 and passes the middle at the middle", () => {
  expect(easeInOut(0)).toBeCloseTo(0, 3);
  expect(easeInOut(0.5)).toBeCloseTo(0.5, 3);
  expect(easeInOut(1)).toBeCloseTo(1, 3);
});

test("the ease is slow at the ends and fast in the middle", () => {
  expect(easeInOut(0.1)).toBeLessThan(0.1);
  expect(easeInOut(0.9)).toBeGreaterThan(0.9);
});
