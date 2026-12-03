import type { Step } from "@/diagrams/clock";
import type { Steps } from "@/diagrams/useTimeline";

export type Place = "browser" | "resolver" | "server";
export type Visit = "first" | "repeat";

export type VisitStep = Step & {
  at: number;
  hop?: readonly [Place, Place];
  label?: string;
  parsed?: boolean;
  painted?: boolean;
};

export type Row = { name: string; start: number; end: number } | { name: string; skip: string };

type Scenario = { steps: Steps<VisitStep>; rows: readonly Row[] };

const first: Scenario = {
  steps: [
    { say: "You type example.com and press Enter.", at: 0 },
    {
      say: "The browser reads the URL: scheme https, host example.com, path /. It needs an IP address for the host.",
      at: 5,
      parsed: true,
    },
    {
      say: "It asks a DNS resolver for the IP address of example.com.",
      at: 20,
      hop: ["browser", "resolver"],
      label: "A? example.com",
    },
    {
      say: "The resolver answers: 93.184.215.14.",
      at: 35,
      hop: ["resolver", "browser"],
      label: "93.184.215.14",
    },
    {
      say: "TCP handshake: the browser asks the server to open a connection on port 443.",
      at: 55,
      hop: ["browser", "server"],
      label: "SYN",
    },
    {
      say: "The server agrees. A full round trip is spent before any data moves.",
      at: 75,
      hop: ["server", "browser"],
      label: "SYN-ACK",
    },
    {
      say: "TLS handshake: the browser lists the encryption it supports and sends a key share.",
      at: 95,
      hop: ["browser", "server"],
      label: "ClientHello",
    },
    {
      say: "The server sends its certificate and its key share. Everything after this is encrypted.",
      at: 115,
      hop: ["server", "browser"],
      label: "ServerHello + cert",
    },
    {
      say: "Now the request itself: GET / on the open connection.",
      at: 135,
      hop: ["browser", "server"],
      label: "GET /",
    },
    {
      say: "The server builds the page and sends the HTML. First byte at 195 ms, last byte at 225 ms.",
      at: 225,
      hop: ["server", "browser"],
      label: "200 OK",
    },
    {
      say: "The browser parses the HTML, lays it out and paints. Pixels at 300 ms.",
      at: 300,
      painted: true,
    },
  ],
  rows: [
    { name: "DNS", start: 5, end: 35 },
    { name: "TCP", start: 35, end: 75 },
    { name: "TLS", start: 75, end: 115 },
    { name: "Request", start: 115, end: 195 },
    { name: "Download", start: 195, end: 225 },
    { name: "Render", start: 225, end: 300 },
  ],
};

const repeat: Scenario = {
  steps: [
    { say: "You open example.com again a few seconds later.", at: 0 },
    {
      say: "The IP address is still in the browser's DNS cache, and the connection from last time is still open.",
      at: 5,
      parsed: true,
    },
    {
      say: "So the request goes straight out on the open connection.",
      at: 25,
      hop: ["browser", "server"],
      label: "GET /",
    },
    {
      say: "The HTML comes back. First byte at 85 ms, last byte at 115 ms.",
      at: 115,
      hop: ["server", "browser"],
      label: "200 OK",
    },
    {
      say: "Parse, layout, paint. Pixels at 190 ms: no DNS lookup and no handshakes this time.",
      at: 190,
      painted: true,
    },
  ],
  rows: [
    { name: "DNS", skip: "cached" },
    { name: "TCP", skip: "connection reused" },
    { name: "TLS", skip: "connection reused" },
    { name: "Request", start: 5, end: 85 },
    { name: "Download", start: 85, end: 115 },
    { name: "Render", start: 115, end: 190 },
  ],
};

export const scenarios: Record<Visit, Scenario> = { first, repeat };

export function roundTrips(steps: readonly VisitStep[], index: number) {
  return steps.slice(0, index + 1).filter((step) => step.hop?.[1] === "browser").length;
}
