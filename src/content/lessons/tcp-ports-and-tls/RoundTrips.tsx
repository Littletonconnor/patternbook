"use client";

import { useState } from "react";

import { DiagramFrame } from "@/diagrams/DiagramFrame";
import { DiagramTabs } from "@/diagrams/DiagramTabs";
import { useTimeline } from "@/diagrams/useTimeline";

import { handshakeSteps } from "./handshakes";
import type { Protocol } from "./handshakes";
import { HandshakeStage } from "./HandshakeStage";

type Distance = "10" | "60" | "150";

export function RoundTrips() {
  const [protocol, setProtocol] = useState<Protocol>("tls13");
  const [distance, setDistance] = useState<Distance>("60");
  const timeline = useTimeline(handshakeSteps(protocol));
  const rtt = Number(distance);
  const flights = timeline.landed;
  const done = timeline.landed === timeline.steps.length - 1;
  return (
    <DiagramFrame
      number="3.1"
      title="Round trips before the first byte"
      header={
        <DiagramTabs
          label="Protocol"
          tabs={[
            { value: "http", label: "HTTP" },
            { value: "tls12", label: "TLS 1.2" },
            { value: "tls13", label: "TLS 1.3" },
          ]}
          value={protocol}
          onChange={(next) => {
            setProtocol(next);
            timeline.reset();
          }}
        />
      }
      timeline={timeline}
      choice={
        <DiagramTabs
          label="Distance to the server"
          tabs={[
            { value: "10", label: "Same city" },
            { value: "60", label: "Across a country" },
            { value: "150", label: "Across an ocean" },
          ]}
          value={distance}
          onChange={setDistance}
        />
      }
      readouts={[
        { label: "Round trips", value: Math.floor(flights / 2) },
        { label: done ? "First byte at" : "Elapsed", value: `${(flights * rtt) / 2} ms` },
      ]}
      caption="Each diagonal is one trip across the network, so two of them make a round trip. Switch protocols to count the handshakes, and move the server further away to see each one get more expensive."
    >
      <HandshakeStage timeline={timeline} protocol={protocol} rtt={rtt} />
    </DiagramFrame>
  );
}
