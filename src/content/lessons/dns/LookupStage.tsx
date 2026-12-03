"use client";

import * as stylex from "@stylexjs/stylex";

import { Actor } from "@/diagrams/Actor";
import { Amount } from "@/diagrams/Amount";
import { Boundary } from "@/diagrams/Boundary";
import { Message } from "@/diagrams/Message";
import type { Role } from "@/diagrams/roles";
import { shape, text } from "@/diagrams/roles";
import { Stage } from "@/diagrams/Stage";
import type { Timeline } from "@/diagrams/useTimeline";
import type { Point } from "@/diagrams/Wire";
import { Wire } from "@/diagrams/Wire";
import { colors } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import { ADDRESS, BROWSER_TTL, RECORD_TTL } from "./lookupSteps";
import type { Cache, Caches, LookupStep, Server } from "./lookupSteps";

const styles = stylex.create({
  key: { fill: colors.ink },
  swatch: { strokeWidth: 1.5 },
});

const wires: Record<string, readonly [Point, Point]> = {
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
};

const caches: { id: Cache; name: string; x: number; width: number; ttl: number }[] = [
  { id: "browser", name: "Browser cache", x: 48, width: 160, ttl: BROWSER_TTL },
  { id: "os", name: "OS cache", x: 256, width: 160, ttl: RECORD_TTL },
  { id: "resolver", name: "Resolver", x: 496, width: 176, ttl: RECORD_TTL },
];

const servers: { id: Server; name: string; detail: string; x: number }[] = [
  { id: "root", name: "Root", detail: "knows the TLDs", x: 336 },
  { id: "tld", name: ".com servers", detail: "know the domains", x: 488 },
  { id: "auth", name: "ns1.example.com", detail: "has the answer", x: 640 },
];

function hopPath(hop: LookupStep["hop"]) {
  if (!hop) {
    return undefined;
  }
  const forward = wires[`${hop[0]}>${hop[1]}`];
  const back = wires[`${hop[1]}>${hop[0]}`];
  return forward ?? (back && ([back[1], back[0]] as const));
}

function roleOf(step: LookupStep, id: Server): Role {
  if (step.hit === id) {
    return "sound";
  }
  return (step.hop?.[1] ?? step.lit) === id ? "focus" : "ink";
}

function record(expires: number, now: number) {
  const left = Math.round(expires - now);
  if (left > 0) {
    return `${ADDRESS} · ${left} s`;
  }
  return expires > 0 ? "expired" : "empty";
}

function Legend() {
  return (
    <g transform="translate(48 196)" {...stylex.props(type.caption, text.muted)}>
      <rect y={-6} width={40} height={4} rx={2} {...stylex.props(styles.key)} />
      <text x={48}>time left before the record expires</text>
      <rect y={14} width={14} height={14} rx={4} {...stylex.props(styles.swatch, shape.sound)} />
      <text x={48} y={26}>
        cache hit, the walk stops here
      </text>
    </g>
  );
}

type CacheProps = { settled: LookupStep; held: Caches; now: number; cut: boolean };

function CacheBoxes({ settled, held, now, cut }: CacheProps) {
  return caches.map((cache) => (
    <Actor
      key={cache.id}
      x={cache.x}
      y={56}
      width={cache.width}
      height={76}
      top
      name={cache.name}
      detail={record(held[cache.id], now)}
      role={roleOf(settled, cache.id)}
    >
      <Amount
        x={12}
        y={62}
        width={cache.width - 24}
        value={(held[cache.id] - now) / cache.ttl}
        cut={cut}
      />
    </Actor>
  ));
}

type StageProps = { timeline: Timeline<LookupStep>; held: Caches; now: number; draining: boolean };

export function LookupStage({ timeline, held, now, draining }: StageProps) {
  const settled = timeline.landedStep;
  const cut = timeline.cut && !draining;
  return (
    <Stage
      height={352}
      label="A DNS lookup: browser, OS and resolver caches, then the root, .com and example.com nameservers."
      cut={cut}
    >
      <Boundary x={32} y={28} width={400} height={124} name="Your computer" />
      <Boundary x={320} y={220} width={464} height={112} name="The DNS hierarchy" />
      {Object.entries(wires).map(([id, [from, to]]) => (
        <Wire key={id} from={from} to={to} />
      ))}
      <CacheBoxes settled={settled} held={held} now={now} cut={cut} />
      <text x={688} y={80} {...stylex.props(type.caption, text.muted)}>
        <tspan x={688}>your ISP, or</tspan>
        <tspan x={688} dy={16}>
          a public one
        </tspan>
        <tspan x={688} dy={16}>
          like 1.1.1.1
        </tspan>
      </text>
      {servers.map((server) => (
        <Actor
          key={server.id}
          x={server.x}
          y={248}
          width={136}
          height={64}
          name={server.name}
          detail={server.detail}
          role={roleOf(settled, server.id)}
        />
      ))}
      <Legend />
      <Message
        timeline={timeline}
        hop={hopPath(timeline.step.hop)}
        label={timeline.step.label ?? ""}
      />
    </Stage>
  );
}
