"use client";

import * as stylex from "@stylexjs/stylex";
import { motion } from "motion/react";

import { Actor } from "@/diagrams/Actor";
import { Message } from "@/diagrams/Message";
import type { Role } from "@/diagrams/roles";
import { light, shape, solid, text } from "@/diagrams/roles";
import { Stage } from "@/diagrams/Stage";
import { stagger } from "@/diagrams/transitions";
import { useClockTime } from "@/diagrams/useDerived";
import type { Timeline } from "@/diagrams/useTimeline";
import type { Point } from "@/diagrams/Wire";
import { Wire } from "@/diagrams/Wire";
import { type } from "@/tokens/typography";

import { compact, COMPACT_WIDTH, ends, narrow, wide } from "./visitLayout";
import type { Layout } from "./visitLayout";
import { scenarios } from "./visitSteps";
import type { Place, Visit, VisitStep } from "./visitSteps";
import { Waterfall } from "./Waterfall";

const styles = stylex.create({ cell: { strokeWidth: 1 }, edge: { strokeWidth: 1.5 } });

const url = [
  { label: "https://", x: 8, width: 66 },
  { label: "example.com", x: 76, width: 90 },
  { label: "/", x: 168, width: 14 },
];

function UrlBar({ at, parsed }: { at: Point; parsed: boolean }) {
  return (
    <g transform={`translate(${at[0]} ${at[1]})`}>
      <rect width={190} height={32} rx={8} {...stylex.props(styles.cell, shape.ink)} />
      {url.map((part) => (
        <g key={part.label}>
          <rect
            x={part.x}
            y={6}
            width={part.width}
            height={20}
            rx={4}
            {...stylex.props(styles.cell, light.on, shape[parsed ? "focus" : "ink"])}
          />
          <text
            x={part.x + part.width / 2}
            y={21}
            textAnchor="middle"
            {...stylex.props(type.codeSmall, text[parsed ? "focus" : "ink"])}
          >
            {part.label}
          </text>
        </g>
      ))}
    </g>
  );
}

const paint = [
  { y: 14, width: 0.55, role: "ink" },
  { y: 28, width: 0.85, role: "ghost" },
  { y: 40, width: 0.7, role: "ghost" },
] as const;

type PageProps = { box: Layout["page"]; painted: boolean; cut: boolean };

function Page({ box, painted, cut }: PageProps) {
  return (
    <g transform={`translate(${box.x} ${box.y})`}>
      <rect
        width={box.width}
        height={box.height}
        rx={8}
        {...stylex.props(styles.edge, light.on, shape[painted ? "ink" : "ghost"])}
      />
      {paint.map((bar, index) => (
        <motion.rect
          key={bar.y}
          x={12}
          y={bar.y}
          width={Math.round((box.width - 24) * bar.width)}
          height={bar.role === "ink" ? 8 : 6}
          rx={2}
          initial={false}
          animate={{ opacity: painted ? 1 : 0 }}
          transition={stagger(cut, index)}
          {...stylex.props(solid[bar.role])}
        />
      ))}
      <text x={box.note[0]} y={box.note[1]} {...stylex.props(type.tag, text.muted)}>
        {painted ? "painted" : "blank screen"}
      </text>
    </g>
  );
}

function roleOf(step: VisitStep, landed: number, place: Place): Role {
  const target = step.hop?.[1] ?? (landed > 0 ? "browser" : undefined);
  return target === place ? "focus" : "ink";
}

type SceneProps = { timeline: Timeline<VisitStep>; visit: Visit; layout: Layout };

function Scene({ timeline, visit, layout }: SceneProps) {
  const time = useClockTime(timeline);
  const settled = timeline.landedStep;
  const hop = timeline.step.hop;
  const from = timeline.steps[timeline.index - 1]?.at ?? 0;
  const repeat = visit === "repeat";
  const at = ends(layout);
  return (
    <>
      <Wire from={at.browser} to={at.resolver} role={repeat ? "ghost" : "ink"} />
      <Wire from={at.browser} to={at.server} />
      <UrlBar at={layout.url} parsed={timeline.landed > 0} />
      <Actor
        {...layout.browser}
        name="Browser"
        detail="your laptop"
        role={roleOf(settled, timeline.landed, "browser")}
      />
      <Actor
        {...layout.resolver}
        name="DNS resolver"
        detail={repeat ? "skipped: cached" : "asks on your behalf"}
        role={repeat ? "ghost" : roleOf(settled, timeline.landed, "resolver")}
      />
      <Actor
        {...layout.server}
        name="Server"
        detail="example.com:443"
        role={roleOf(settled, timeline.landed, "server")}
      />
      <Page box={layout.page} painted={settled.painted === true} cut={timeline.cut} />
      {layout.waterfall && (
        <Waterfall
          rows={scenarios[visit].rows}
          time={time}
          from={from}
          to={timeline.step.at}
          placement={layout.waterfall}
        />
      )}
      <Message
        timeline={timeline}
        hop={hop && [at[hop[0]], at[hop[1]]]}
        label={timeline.step.label ?? ""}
      />
    </>
  );
}

type StageProps = { timeline: Timeline<VisitStep>; visit: Visit };

export function VisitStage({ timeline, visit }: StageProps) {
  return (
    <Stage
      height={wide.height}
      label="The browser, a DNS resolver and the server, above a waterfall of DNS, TCP, TLS, request, download and render."
      cut={timeline.cut}
      narrow={{
        height: narrow.height,
        children: <Scene timeline={timeline} visit={visit} layout={narrow} />,
      }}
    >
      <Scene timeline={timeline} visit={visit} layout={wide} />
    </Stage>
  );
}

export function CompactVisitStage({ timeline }: { timeline: Timeline<VisitStep> }) {
  return (
    <Stage
      height={compact.height}
      width={COMPACT_WIDTH}
      label="The browser asks a DNS resolver for the address, then opens a connection to the server and paints the page."
      cut={timeline.cut}
    >
      <Scene timeline={timeline} visit="first" layout={compact} />
    </Stage>
  );
}
