"use client";

import * as stylex from "@stylexjs/stylex";
import { createContext, use, useId } from "react";
import type { ReactNode } from "react";

import { colors } from "@/tokens/tokens.stylex";

export const STAGE_WIDTH = 800;
export const GRID = 16;
export const INSET = 64;
export const NARROW_WIDTH = 400;

const HatchId = createContext("hatch");

const styles = stylex.create({
  stage: { backgroundColor: colors.sunken, display: "block" },
  svg: { overflow: "visible", display: "block", height: "auto", width: "100%" },
  dot: { fill: colors.lineStrong },
  hatch: { stroke: colors.fault, strokeWidth: 1, opacity: 0.4 },
  wide: { display: { default: "none", "@media (min-width: 640px)": "block" } },
  narrow: { display: { default: "block", "@media (min-width: 640px)": "none" } },
});

type CanvasProps = { height: number; width: number; label: string; children?: ReactNode };

function Canvas({ height, width, label, children }: CanvasProps) {
  const id = useId();
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      {...stylex.props(styles.svg)}
    >
      <defs>
        <pattern id={`${id}-grid`} width={GRID} height={GRID} patternUnits="userSpaceOnUse">
          <circle cx={GRID / 2} cy={GRID / 2} r={1} {...stylex.props(styles.dot)} />
        </pattern>
        <pattern
          id={`${id}-hatch`}
          width={6}
          height={6}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1={0} y1={0} x2={0} y2={6} {...stylex.props(styles.hatch)} />
        </pattern>
      </defs>
      <rect width={width} height={height} fill={`url(#${id}-grid)`} />
      <HatchId value={`url(#${id}-hatch)`}>{children}</HatchId>
    </svg>
  );
}

export function useHatch() {
  return use(HatchId);
}

type Layout = { height: number; width?: number; children?: ReactNode };

type StageProps = Layout & { label: string; cut?: boolean; narrow?: Layout };

export function Stage({
  height,
  width = STAGE_WIDTH,
  label,
  cut = false,
  narrow,
  children,
}: StageProps) {
  return (
    <div {...stylex.props(styles.stage, stylex.defaultMarker())} data-cut={cut || undefined}>
      <div {...stylex.props(narrow && styles.wide)}>
        <Canvas height={height} width={width} label={label}>
          {children}
        </Canvas>
      </div>
      {narrow && (
        <div {...stylex.props(styles.narrow)}>
          <Canvas height={narrow.height} width={narrow.width ?? NARROW_WIDTH} label={label}>
            {narrow.children}
          </Canvas>
        </div>
      )}
    </div>
  );
}
