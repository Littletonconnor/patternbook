"use client";

import { useState } from "react";

import { DiagramFrame } from "@/diagrams/DiagramFrame";
import { DiagramTabs } from "@/diagrams/DiagramTabs";
import { useTimeline } from "@/diagrams/useTimeline";
import { timing } from "@/tokens/timing";

import { loads, parserWaited, stepAtTime } from "./loads";
import type { Loading } from "./loads";
import { RenderStage } from "./RenderStage";

const pace = { kind: "time", msPerUnit: 9, min: timing.move } as const;

export function FirstPaint() {
  const [loading, setLoading] = useState<Loading>("block");
  const { steps, segments, firstPaint } = loads[loading];
  const timeline = useTimeline(steps, pace);
  const settled = timeline.landedStep.at;
  return (
    <DiagramFrame
      number="5.1"
      title="What blocks the first paint"
      header={
        <DiagramTabs
          label="How the script is loaded"
          tabs={[
            { value: "block", label: "<script>" },
            { value: "defer", label: "defer" },
            { value: "async", label: "async" },
          ]}
          value={loading}
          onChange={(next) => {
            setLoading(next);
            timeline.seek(stepAtTime(loads[next].steps, settled));
          }}
        />
      }
      timeline={timeline}
      actions={[{ label: "Load the page", onPress: timeline.restart }]}
      readouts={[
        { label: "Parser waited", value: `${parserWaited(segments, settled)} ms` },
        { label: "First paint", value: settled >= firstPaint ? `${firstPaint} ms` : "not yet" },
      ]}
      caption="Illustrative timings, slowed down. The scrubber is a time axis here: its ticks sit at the moments something happens, not at even steps."
    >
      <RenderStage timeline={timeline} loading={loading} />
    </DiagramFrame>
  );
}
