"use client";

import * as stylex from "@stylexjs/stylex";
import { useState } from "react";

import { DiagramFrame } from "@/diagrams/DiagramFrame";
import { useTimeline } from "@/diagrams/useTimeline";
import { colors } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import { LookupStage } from "./LookupStage";
import { cachesAt, empty, lookupSteps } from "./lookupSteps";
import type { Caches } from "./lookupSteps";

const styles = stylex.create({ clock: { color: colors.inkMuted } });

type World = { now: number; base: Caches; at: number; looked: boolean; draining: boolean };

const start: World = { now: 0, base: empty, at: 0, looked: false, draining: false };

function clockText(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function DnsLookup() {
  const [world, setWorld] = useState(start);
  const steps = lookupSteps(world.base, world.at);
  const timeline = useTimeline(steps);
  const held = cachesAt(world.base, steps, timeline.landed);
  const lookUp = () => {
    const base = world.looked ? cachesAt(world.base, steps, steps.length - 1) : world.base;
    setWorld({ ...world, base, at: world.now, looked: true, draining: false });
    timeline.restart();
  };
  const wait = (seconds: number) => {
    const now = world.now + seconds;
    setWorld({ ...world, now, at: world.looked ? world.at : now, draining: true });
    timeline.seek(world.looked ? steps.length - 1 : 0);
  };
  return (
    <DiagramFrame
      number="2.1"
      title="Asking around for an address"
      header={
        <span {...stylex.props(type.number, styles.clock)}>clock {clockText(world.now)}</span>
      }
      timeline={timeline}
      actions={[
        { label: "Look up example.com", onPress: lookUp },
        { label: "Wait 1 minute", onPress: () => wait(60) },
        { label: "Wait 5 minutes", onPress: () => wait(300) },
      ]}
      readouts={[
        { label: "Network questions", value: timeline.landedStep.net },
        { label: "Lookup time", value: `${timeline.landedStep.ms} ms` },
      ]}
      caption="Look up once to see the full walk. Look up again for a cache hit. Wait 1 minute and the browser cache expires first; wait 5 and they all do."
    >
      <LookupStage timeline={timeline} held={held} now={world.now} draining={world.draining} />
    </DiagramFrame>
  );
}
