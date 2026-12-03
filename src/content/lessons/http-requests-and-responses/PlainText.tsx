"use client";

import { useState } from "react";

import { DiagramFrame } from "@/diagrams/DiagramFrame";
import { DiagramTabs } from "@/diagrams/DiagramTabs";
import { useTimeline } from "@/diagrams/useTimeline";

import { exchanges, exchangeSteps, responseBytes } from "./exchanges";
import type { Example } from "./exchanges";
import { HttpStage } from "./HttpStage";

export function PlainText() {
  const [example, setExample] = useState<Example>("get");
  const timeline = useTimeline(exchangeSteps);
  const answered = timeline.landed >= 5;
  return (
    <DiagramFrame
      number="4.1"
      title="The whole conversation in plain text"
      header={
        <DiagramTabs
          label="Example"
          tabs={[
            { value: "get", label: "GET a page" },
            { value: "post", label: "POST a comment" },
            { value: "revalidate", label: "Revalidate" },
          ]}
          value={example}
          onChange={(next) => {
            setExample(next);
            timeline.reset();
          }}
        />
      }
      timeline={timeline}
      actions={[{ label: "Send request", onPress: timeline.restart }]}
      readouts={[
        { label: "Status", value: answered ? exchanges[example].status : "—" },
        { label: "Bytes sent back", value: answered ? responseBytes(example) : 0 },
      ]}
      caption="Real HTTP/1.1 text, byte counts included. HTTP/2 and 3 send the same fields as binary frames, but they mean the same thing."
    >
      <HttpStage timeline={timeline} example={example} />
    </DiagramFrame>
  );
}
