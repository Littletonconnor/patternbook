"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";

import type { Role } from "@/diagrams/roles";
import { light, shape, solid, text } from "@/diagrams/roles";
import { Stage } from "@/diagrams/Stage";
import { stagger } from "@/diagrams/transitions";
import { useClockTime } from "@/diagrams/useDerived";
import type { Timeline } from "@/diagrams/useTimeline";
import { type } from "@/tokens/typography";

import { Lanes } from "./Lanes";
import { loads, parserLine } from "./loads";
import type { LoadStep, Loading } from "./loads";
import { SourceCard } from "./SourceCard";

const styles = stylex.create({ screen: { strokeWidth: 1.5 } });

const paint = [
  { y: 254, width: 96, role: "ink" },
  { y: 272, width: 188, role: "ghost" },
  { y: 286, width: 168, role: "ghost" },
  { y: 300, width: 132, role: "ghost" },
] as const;

function Screen({
  painted,
  firstPaint,
  cut,
}: {
  painted: boolean;
  firstPaint: number;
  cut: boolean;
}) {
  return (
    <g>
      <text x={360} y={260} {...stylex.props(type.ui, text.soft)}>
        Screen
      </text>
      <rect
        x={440}
        y={240}
        width={220}
        height={96}
        rx={8}
        {...stylex.props(styles.screen, light.on, shape[painted ? "ink" : "ghost"])}
      />
      {paint.map((bar, index) => (
        <motion.rect
          key={bar.y}
          x={456}
          y={bar.y}
          width={bar.width}
          height={bar.role === "ink" ? 10 : 6}
          rx={2}
          initial={false}
          animate={{ opacity: painted ? 1 : 0 }}
          transition={stagger(cut, index)}
          {...stylex.props(solid[bar.role])}
        />
      ))}
      <text x={676} y={260} {...stylex.props(type.caption, text.muted)}>
        <tspan x={676}>{painted ? "Painted at" : "Blank. Nothing"}</tspan>
        <tspan x={676} dy={16}>
          {painted ? `${firstPaint} ms.` : "has painted yet."}
        </tspan>
      </text>
    </g>
  );
}

function cursorRole(step: LoadStep, loading: Loading): Role {
  const segment = loads[loading].segments.find(
    (each) => each.lane === 0 && each.start <= step.at && step.at < each.end,
  );
  if (segment?.kind === "blocked") {
    return "fault";
  }
  return segment?.kind === "paused" ? "ghost" : "signal";
}

type StageProps = { timeline: Timeline<LoadStep>; loading: Loading };

export function RenderStage({ timeline, loading }: StageProps) {
  const time = useClockTime(timeline);
  const { segments, attribute, firstPaint } = loads[loading];
  const settled = timeline.landedStep.at;
  const painted = settled >= firstPaint;
  return (
    <Stage
      height={384}
      label="The HTML source with the parser's position, beside time lanes for the parser, two downloads and the script, and the screen."
      cut={timeline.cut}
    >
      <SourceCard
        time={time}
        segments={segments}
        attribute={attribute}
        parsedTo={Math.floor(parserLine(segments, settled))}
        cursor={cursorRole(timeline.step, loading)}
      />
      <Lanes
        time={time}
        segments={segments}
        from={timeline.steps[timeline.index - 1]?.at ?? 0}
        to={timeline.step.at}
        firstPaint={firstPaint}
        painted={painted}
        cut={timeline.cut}
      />
      <Screen painted={painted} firstPaint={firstPaint} cut={timeline.cut} />
    </Stage>
  );
}
