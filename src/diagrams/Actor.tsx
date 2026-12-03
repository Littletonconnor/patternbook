"use client";

import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import { type } from "@/tokens/typography";

import { light, shape, text } from "./roles";
import type { Role } from "./roles";
import { useHatch } from "./Stage";

const styles = stylex.create({
  box: { strokeWidth: 1.5 },
  hatch: { pointerEvents: "none" },
});

export type Box = { x: number; y: number; width: number; height: number };

type ActorProps = Box & {
  name: string;
  detail?: ReactNode;
  role?: Role;
  top?: boolean;
  children?: ReactNode;
};

export function Actor({
  x,
  y,
  width,
  height,
  name,
  detail,
  role = "ink",
  top,
  children,
}: ActorProps) {
  const hatch = useHatch();
  const middle = height / 2;
  const nameY = top ? 26 : middle + (detail ? -3 : 5);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={width}
        height={height}
        rx={8}
        {...stylex.props(styles.box, shape[role], light.on)}
      />
      {role === "fault" && (
        <rect width={width} height={height} rx={8} fill={hatch} {...stylex.props(styles.hatch)} />
      )}
      <text
        x={width / 2}
        y={nameY}
        textAnchor="middle"
        {...stylex.props(type.control, text[role === "ghost" ? "ghost" : "ink"])}
      >
        {name}
      </text>
      {detail !== undefined && (
        <text
          x={width / 2}
          y={nameY + 17}
          textAnchor="middle"
          {...stylex.props(type.tag, text.soft)}
        >
          {detail}
        </text>
      )}
      {children}
    </g>
  );
}
