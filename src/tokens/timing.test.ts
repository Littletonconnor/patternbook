import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "vitest";

import { ease, timing } from "./timing";

const source = readFileSync(join(process.cwd(), "src", "tokens", "tokens.stylex.ts"), "utf8");

function cssValue(name: string) {
  return new RegExp(`\\b${name}: "([^"]+)"`).exec(source)?.[1];
}

test("the timings in milliseconds match the motion tokens", () => {
  for (const name of ["press", "move", "travel", "stagger"] as const) {
    expect(cssValue(name)).toBe(`${timing[name]}ms`);
  }
});

test("the easing curves match the motion tokens", () => {
  expect(cssValue("easeOut")).toBe(`cubic-bezier(${ease.out.join(", ")})`);
  expect(cssValue("easeInOut")).toBe(`cubic-bezier(${ease.inOut.join(", ")})`);
});
