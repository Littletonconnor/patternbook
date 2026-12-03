"use client";

import { useState } from "react";

import { DiagramFrame } from "@/diagrams/DiagramFrame";
import { DiagramTabs } from "@/diagrams/DiagramTabs";
import { useTimeline } from "@/diagrams/useTimeline";

import { VisitStage } from "./VisitStage";
import { roundTrips, scenarios } from "./visitSteps";
import type { Visit } from "./visitSteps";

export function KeypressToPixels() {
  const [visit, setVisit] = useState<Visit>("first");
  const timeline = useTimeline(scenarios[visit].steps);
  return (
    <DiagramFrame
      number="1.1"
      title="From keypress to pixels"
      header={
        <DiagramTabs
          label="Visit"
          tabs={[
            { value: "first", label: "First visit" },
            { value: "repeat", label: "Repeat visit" },
          ]}
          value={visit}
          onChange={(next) => {
            setVisit(next);
            timeline.reset();
          }}
        />
      }
      timeline={timeline}
      actions={[{ label: "Press Enter", onPress: timeline.restart }]}
      readouts={[
        { label: "Elapsed", value: `${timeline.landedStep.at} ms` },
        { label: "Round trips", value: roundTrips(timeline.steps, timeline.landed) },
      ]}
      caption="Illustrative timings for a 40 ms round trip, slowed down. Switch to Repeat visit to see what a DNS cache and an open connection skip."
    >
      <VisitStage timeline={timeline} visit={visit} />
    </DiagramFrame>
  );
}
