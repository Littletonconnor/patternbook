import type { Box } from "@/diagrams/Actor";
import type { Point } from "@/diagrams/Wire";

import type { Cache } from "./lookupSteps";

export type Wires = Record<string, readonly [Point, Point]>;

export type Layout = {
  height: number;
  wires: Wires;
  computer: Box;
  hierarchy: Box;
  caches: Record<Cache, Box>;
  servers: Record<"root" | "tld" | "auth", Box>;
  note: Point;
  legend: Point;
};

export const wide: Layout = {
  height: 352,
  wires: {
    "browser>os": [
      [208, 94],
      [256, 94],
    ],
    "os>resolver": [
      [416, 94],
      [496, 94],
    ],
    "resolver>root": [
      [584, 132],
      [404, 248],
    ],
    "resolver>tld": [
      [584, 132],
      [556, 248],
    ],
    "resolver>auth": [
      [584, 132],
      [708, 248],
    ],
  },
  computer: { x: 32, y: 28, width: 400, height: 124 },
  hierarchy: { x: 320, y: 220, width: 464, height: 112 },
  caches: {
    browser: { x: 48, y: 56, width: 160, height: 76 },
    os: { x: 256, y: 56, width: 160, height: 76 },
    resolver: { x: 496, y: 56, width: 176, height: 76 },
  },
  servers: {
    root: { x: 336, y: 248, width: 136, height: 64 },
    tld: { x: 488, y: 248, width: 136, height: 64 },
    auth: { x: 640, y: 248, width: 136, height: 64 },
  },
  note: [688, 80],
  legend: [48, 196],
};

export const narrow: Layout = {
  height: 448,
  wires: {
    "browser>os": [
      [184, 82],
      [216, 82],
    ],
    "os>resolver": [
      [296, 120],
      [152, 168],
    ],
    "resolver>root": [
      [112, 244],
      [74, 304],
    ],
    "resolver>tld": [
      [112, 244],
      [200, 304],
    ],
    "resolver>auth": [
      [112, 244],
      [326, 304],
    ],
  },
  computer: { x: 8, y: 16, width: 384, height: 120 },
  hierarchy: { x: 8, y: 276, width: 384, height: 108 },
  caches: {
    browser: { x: 24, y: 44, width: 160, height: 76 },
    os: { x: 216, y: 44, width: 160, height: 76 },
    resolver: { x: 24, y: 168, width: 176, height: 76 },
  },
  servers: {
    root: { x: 16, y: 304, width: 116, height: 64 },
    tld: { x: 142, y: 304, width: 116, height: 64 },
    auth: { x: 268, y: 304, width: 116, height: 64 },
  },
  note: [216, 192],
  legend: [24, 412],
};
