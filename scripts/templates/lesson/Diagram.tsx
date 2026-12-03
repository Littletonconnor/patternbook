"use client";

import { DiagramFrame } from "@/diagrams/DiagramFrame";
import { Stage } from "@/diagrams/Stage";
import { useTimeline } from "@/diagrams/useTimeline";
import type { Steps } from "@/diagrams/useTimeline";

type NewDiagramStep = { say: string };

const steps: Steps<NewDiagramStep> = [
  { say: "The starting state, before anything happens." },
  { say: "One sentence on what changed in this step." },
];

export function NewDiagram() {
  const timeline = useTimeline(steps);
  return (
    <DiagramFrame
      number="0.0"
      title="Diagram title"
      timeline={timeline}
      caption="One sentence on what to look for."
    >
      <Stage height={320} label="Diagram title" cut={timeline.cut} />
    </DiagramFrame>
  );
}
