import type { Box } from "@/diagrams/Actor";
import type { Point } from "@/diagrams/Wire";

import type { Place } from "./visitSteps";
import type { Placement } from "./Waterfall";

export type Layout = {
  height: number;
  url: Point;
  browser: Box;
  resolver: Box;
  server: Box;
  page: Box & { note: Point };
  waterfall?: Placement;
};

export const wide: Layout = {
  height: 448,
  url: [48, 24],
  browser: { x: 48, y: 80, width: 176, height: 72 },
  resolver: { x: 576, y: 24, width: 176, height: 64 },
  server: { x: 576, y: 136, width: 176, height: 64 },
  page: { x: 48, y: 168, width: 176, height: 56, note: [192, 32] },
  waterfall: { left: 48, top: 264, scale: { x: 144, perUnit: 2 } },
};

const phone = {
  url: [24, 16],
  browser: { x: 24, y: 64, width: 160, height: 64 },
  resolver: { x: 224, y: 48, width: 152, height: 56 },
  server: { x: 224, y: 136, width: 152, height: 56 },
  page: { x: 24, y: 144, width: 160, height: 56, note: [0, 76] },
} as const satisfies Omit<Layout, "height" | "waterfall">;

export const narrow: Layout = {
  ...phone,
  height: 448,
  waterfall: { left: 24, top: 272, scale: { x: 104, perUnit: 0.8 } },
};

export const COMPACT_WIDTH = 480;

export const compact: Layout = {
  ...phone,
  height: 240,
  resolver: { ...phone.resolver, x: 304 },
  server: { ...phone.server, x: 304 },
};

export function ends({ browser, resolver, server }: Layout): Record<Place, Point> {
  return {
    browser: [browser.x + browser.width, browser.y + browser.height / 2],
    resolver: [resolver.x, resolver.y + resolver.height / 2],
    server: [server.x, server.y + server.height / 2],
  };
}
