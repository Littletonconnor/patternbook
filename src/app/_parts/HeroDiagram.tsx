"use client";

import * as stylex from "@stylexjs/stylex";

import { CompactVisitStage } from "@/content/lessons/what-happens-when-you-type-a-url/VisitStage";
import {
  roundTrips,
  scenarios,
} from "@/content/lessons/what-happens-when-you-type-a-url/visitSteps";
import { DiagramFrame } from "@/diagrams/DiagramFrame";
import { useTimeline } from "@/diagrams/useTimeline";

const styles = stylex.create({
  diagram: {
    display: "flex",
    flexBasis: "420px",
    flexGrow: "1",
    flexShrink: "1",
    maxWidth: 520,
    minWidth: 0,
  },
});

export function HeroDiagram() {
  const timeline = useTimeline(scenarios.first.steps);
  return (
    <div {...stylex.props(styles.diagram)}>
      <DiagramFrame
        number="1.1"
        title="From keypress to pixels"
        timeline={timeline}
        actions={[{ label: "Press Enter", onPress: timeline.restart }]}
        readouts={[
          { label: "Elapsed", value: `${timeline.landedStep.at} ms` },
          { label: "Round trips", value: roundTrips(timeline.steps, timeline.landed) },
        ]}
        caption="From lesson 1, with illustrative timings for a 40 ms round trip. Every lesson has a diagram like this one that you can step through."
      >
        <CompactVisitStage timeline={timeline} />
      </DiagramFrame>
    </div>
  );
}
