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

import { narrow, wide } from "./lookupLayout";
import type { Layout, Wires } from "./lookupLayout";
import { ADDRESS, BROWSER_TTL, RECORD_TTL } from "./lookupSteps";
import type { Cache, Caches, LookupStep, Server } from "./lookupSteps";

const styles = stylex.create({
  key: { fill: colors.ink },
  swatch: { strokeWidth: 1.5 },
});

const caches: { id: Cache; name: string; ttl: number }[] = [
  { id: "browser", name: "Browser cache", ttl: BROWSER_TTL },
  { id: "os", name: "OS cache", ttl: RECORD_TTL },
  { id: "resolver", name: "Resolver", ttl: RECORD_TTL },
];

const servers: { id: "root" | "tld" | "auth"; name: string; detail: string }[] = [
  { id: "root", name: "Root", detail: "knows the TLDs" },
  { id: "tld", name: ".com servers", detail: "know the domains" },
  { id: "auth", name: "ns1.example.com", detail: "has the answer" },
];

function hopPath(wires: Wires, hop: LookupStep["hop"]) {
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

function Legend({ at }: { at: Point }) {
  return (
    <g transform={`translate(${at[0]} ${at[1]})`} {...stylex.props(type.caption, text.muted)}>
      <rect y={-6} width={40} height={4} rx={2} {...stylex.props(styles.key)} />
      <text x={48}>time left before the record expires</text>
      <rect y={14} width={14} height={14} rx={4} {...stylex.props(styles.swatch, shape.sound)} />
      <text x={48} y={26}>
        cache hit, the walk stops here
      </text>
    </g>
  );
}

type CacheProps = {
  boxes: Layout["caches"];
  settled: LookupStep;
  held: Caches;
  now: number;
  cut: boolean;
};

function CacheBoxes({ boxes, settled, held, now, cut }: CacheProps) {
  return caches.map((cache) => (
    <Actor
      key={cache.id}
      {...boxes[cache.id]}
      top
      name={cache.name}
      detail={record(held[cache.id], now)}
      role={roleOf(settled, cache.id)}
    >
      <Amount
        x={12}
        y={62}
        width={boxes[cache.id].width - 24}
        value={(held[cache.id] - now) / cache.ttl}
        cut={cut}
      />
    </Actor>
  ));
}

type SceneProps = {
  timeline: Timeline<LookupStep>;
  held: Caches;
  now: number;
  cut: boolean;
  layout: Layout;
};

function Note({ at }: { at: Point }) {
  return (
    <text x={at[0]} y={at[1]} {...stylex.props(type.caption, text.muted)}>
      <tspan x={at[0]}>your ISP, or</tspan>
      <tspan x={at[0]} dy={16}>
        a public one
      </tspan>
      <tspan x={at[0]} dy={16}>
        like 1.1.1.1
      </tspan>
    </text>
  );
}

function Scene({ timeline, held, now, cut, layout }: SceneProps) {
  const settled = timeline.landedStep;
  return (
    <>
      <Boundary {...layout.computer} name="Your computer" />
      <Boundary {...layout.hierarchy} name="The DNS hierarchy" />
      {Object.entries(layout.wires).map(([id, [from, to]]) => (
        <Wire key={id} from={from} to={to} />
      ))}
      <CacheBoxes boxes={layout.caches} settled={settled} held={held} now={now} cut={cut} />
      <Note at={layout.note} />
      {servers.map((server) => (
        <Actor
          key={server.id}
          {...layout.servers[server.id]}
          name={server.name}
          detail={server.detail}
          role={roleOf(settled, server.id)}
        />
      ))}
      <Legend at={layout.legend} />
      <Message
        timeline={timeline}
        hop={hopPath(layout.wires, timeline.step.hop)}
        label={timeline.step.label ?? ""}
      />
    </>
  );
}

type StageProps = { timeline: Timeline<LookupStep>; held: Caches; now: number; draining: boolean };

export function LookupStage({ timeline, held, now, draining }: StageProps) {
  const cut = timeline.cut && !draining;
  const scene = { timeline, held, now, cut };
  return (
    <Stage
      height={wide.height}
      label="A DNS lookup: browser, OS and resolver caches, then the root, .com and example.com nameservers."
      cut={cut}
      narrow={{ height: narrow.height, children: <Scene {...scene} layout={narrow} /> }}
    >
      <Scene {...scene} layout={wide} />
    </Stage>
  );
}
