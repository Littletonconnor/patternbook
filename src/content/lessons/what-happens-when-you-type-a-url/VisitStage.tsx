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

import { scenarios } from "./visitSteps";
import type { Place, Visit, VisitStep } from "./visitSteps";
import { Waterfall } from "./Waterfall";

const styles = stylex.create({ cell: { strokeWidth: 1 }, edge: { strokeWidth: 1.5 } });

const ends: Record<Place, Point> = { browser: [224, 116], resolver: [576, 56], server: [576, 168] };

const url = [
  { label: "https://", x: 56, width: 66 },
  { label: "example.com", x: 124, width: 90 },
  { label: "/", x: 216, width: 14 },
];

function UrlBar({ parsed }: { parsed: boolean }) {
  return (
    <g>
      <rect
        x={48}
        y={24}
        width={190}
        height={32}
        rx={8}
        {...stylex.props(styles.cell, shape.ink)}
      />
      {url.map((part) => (
        <g key={part.label}>
          <rect
            x={part.x}
            y={30}
            width={part.width}
            height={20}
            rx={4}
            {...stylex.props(styles.cell, light.on, shape[parsed ? "focus" : "ink"])}
          />
          <text
            x={part.x + part.width / 2}
            y={45}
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
  { y: 182, width: 96, role: "ink" },
  { y: 196, width: 152, role: "ghost" },
  { y: 208, width: 120, role: "ghost" },
] as const;

function Page({ painted, cut }: { painted: boolean; cut: boolean }) {
  return (
    <g>
      <rect
        x={48}
        y={168}
        width={176}
        height={56}
        rx={8}
        {...stylex.props(styles.edge, light.on, shape[painted ? "ink" : "ghost"])}
      />
      {paint.map((bar, index) => (
        <motion.rect
          key={bar.y}
          x={60}
          y={bar.y}
          width={bar.width}
          height={bar.role === "ink" ? 8 : 6}
          rx={2}
          initial={false}
          animate={{ opacity: painted ? 1 : 0 }}
          transition={stagger(cut, index)}
          {...stylex.props(solid[bar.role])}
        />
      ))}
      <text x={240} y={200} {...stylex.props(type.tag, text.muted)}>
        {painted ? "painted" : "blank screen"}
      </text>
    </g>
  );
}

function roleOf(step: VisitStep, landed: number, place: Place): Role {
  const target = step.hop?.[1] ?? (landed > 0 ? "browser" : undefined);
  return target === place ? "focus" : "ink";
}

type StageProps = { timeline: Timeline<VisitStep>; visit: Visit };

export function VisitStage({ timeline, visit }: StageProps) {
  const time = useClockTime(timeline);
  const settled = timeline.landedStep;
  const hop = timeline.step.hop;
  const from = timeline.steps[timeline.index - 1]?.at ?? 0;
  const repeat = visit === "repeat";
  return (
    <Stage
      height={448}
      label="The browser, a DNS resolver and the server, above a waterfall of DNS, TCP, TLS, request, download and render."
      cut={timeline.cut}
    >
      <Wire from={ends.browser} to={ends.resolver} role={repeat ? "ghost" : "ink"} />
      <Wire from={ends.browser} to={ends.server} />
      <UrlBar parsed={timeline.landed > 0} />
      <Actor
        x={48}
        y={80}
        width={176}
        height={72}
        name="Browser"
        detail="your laptop"
        role={roleOf(settled, timeline.landed, "browser")}
      />
      <Actor
        x={576}
        y={24}
        width={176}
        height={64}
        name="DNS resolver"
        detail={repeat ? "skipped: answer cached" : "asks on your behalf"}
        role={repeat ? "ghost" : roleOf(settled, timeline.landed, "resolver")}
      />
      <Actor
        x={576}
        y={136}
        width={176}
        height={64}
        name="Server"
        detail="example.com:443"
        role={roleOf(settled, timeline.landed, "server")}
      />
      <Page painted={settled.painted === true} cut={timeline.cut} />
      <Waterfall rows={scenarios[visit].rows} time={time} from={from} to={timeline.step.at} />
      <Message
        timeline={timeline}
        hop={hop && [ends[hop[0]], ends[hop[1]]]}
        label={timeline.step.label ?? ""}
      />
    </Stage>
  );
}
