"use client";

import { DiagramFrame } from "./DiagramFrame";
import { useTimeline } from "./useTimeline";
import type { Steps } from "./useTimeline";

export const sayings = ["First step.", "Second step.", "Third step.", "Fourth step."] as const;

const steps: Steps<{ say: string }> = [
  { say: sayings[0] },
  { say: sayings[1] },
  { say: sayings[2] },
  { say: sayings[3] },
];

export function Stepped() {
  const timeline = useTimeline(steps);
  return (
    <DiagramFrame number="9.9" title="Test diagram" timeline={timeline} caption="A test diagram.">
      <p>Stage</p>
    </DiagramFrame>
  );
}
