"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";

import type { Role } from "@/diagrams/roles";
import { light, shape, solid, text } from "@/diagrams/roles";
import { Stage } from "@/diagrams/Stage";
import { stagger } from "@/diagrams/transitions";
import { useClockTime } from "@/diagrams/useDerived";
import type { Timeline } from "@/diagrams/useTimeline";
import type { Point } from "@/diagrams/Wire";
import { type } from "@/tokens/typography";

import { Lanes } from "./Lanes";
import type { LanePlace } from "./Lanes";
import { loads, parserLine } from "./loads";
import type { LoadStep, Loading } from "./loads";
import { SourceCard } from "./SourceCard";
import type { SourcePlace } from "./SourceCard";

const styles = stylex.create({ screen: { strokeWidth: 1.5 } });

type ScreenPlace = { label: Point; x: number; y: number; note: Point };

type Layout = {
  height: number;
  source: SourcePlace;
  lanes: LanePlace;
  screen: ScreenPlace;
};

const wide: Layout = {
  height: 384,
  source: { x: 32, y: 24, width: 312 },
  lanes: { labelX: 360, top: 0, scale: { x: 440, perUnit: 1.1 } },
  screen: { label: [360, 260], x: 440, y: 240, note: [676, 260] },
};

const narrow: Layout = {
  height: 752,
  source: { x: 24, y: 24, width: 352 },
  lanes: { labelX: 24, top: 352, scale: { x: 112, perUnit: 0.84 } },
  screen: { label: [24, 620], x: 112, y: 600, note: [112, 720] },
};

const paint = [
  { y: 14, width: 96, role: "ink" },
  { y: 32, width: 188, role: "ghost" },
  { y: 46, width: 168, role: "ghost" },
  { y: 60, width: 132, role: "ghost" },
] as const;

type ScreenProps = { place: ScreenPlace; painted: boolean; firstPaint: number; cut: boolean };

function Screen({ place, painted, firstPaint, cut }: ScreenProps) {
  const [noteX, noteY] = place.note;
  return (
    <g>
      <text x={place.label[0]} y={place.label[1]} {...stylex.props(type.ui, text.soft)}>
        Screen
      </text>
      <rect
        x={place.x}
        y={place.y}
        width={220}
        height={96}
        rx={8}
        {...stylex.props(styles.screen, light.on, shape[painted ? "ink" : "ghost"])}
      />
      {paint.map((bar, index) => (
        <motion.rect
          key={bar.y}
          x={place.x + 16}
          y={place.y + bar.y}
          width={bar.width}
          height={bar.role === "ink" ? 10 : 6}
          rx={2}
          initial={false}
          animate={{ opacity: painted ? 1 : 0 }}
          transition={stagger(cut, index)}
          {...stylex.props(solid[bar.role])}
        />
      ))}
      <text x={noteX} y={noteY} {...stylex.props(type.caption, text.muted)}>
        <tspan x={noteX}>{painted ? "Painted at" : "Blank. Nothing"}</tspan>
        <tspan x={noteX} dy={16}>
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

function Scene({ timeline, loading, layout }: StageProps & { layout: Layout }) {
  const time = useClockTime(timeline);
  const { segments, attribute, firstPaint } = loads[loading];
  const settled = timeline.landedStep.at;
  const painted = settled >= firstPaint;
  return (
    <>
      <SourceCard
        place={layout.source}
        time={time}
        segments={segments}
        attribute={attribute}
        parsedTo={Math.floor(parserLine(segments, settled))}
        cursor={cursorRole(timeline.step, loading)}
      />
      <Lanes
        place={layout.lanes}
        time={time}
        segments={segments}
        from={timeline.steps[timeline.index - 1]?.at ?? 0}
        to={timeline.step.at}
        firstPaint={firstPaint}
        painted={painted}
        cut={timeline.cut}
      />
      <Screen place={layout.screen} painted={painted} firstPaint={firstPaint} cut={timeline.cut} />
    </>
  );
}

export function RenderStage({ timeline, loading }: StageProps) {
  return (
    <Stage
      height={wide.height}
      label="The HTML source with the parser's position, beside time lanes for the parser, two downloads and the script, and the screen."
      cut={timeline.cut}
      narrow={{
        height: narrow.height,
        children: <Scene timeline={timeline} loading={loading} layout={narrow} />,
      }}
    >
      <Scene timeline={timeline} loading={loading} layout={wide} />
    </Stage>
  );
}
