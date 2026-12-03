import type { Step } from "@/diagrams/clock";
import type { Steps } from "@/diagrams/useTimeline";

export type Loading = "block" | "defer" | "async";
export type Kind = "parse" | "blocked" | "paused" | "net" | "run";
export type Lane = 0 | 1 | 2 | 3;

export type Segment = {
  lane: Lane;
  start: number;
  end: number;
  kind: Kind;
  lines?: readonly [number, number];
  label?: string;
};

export type LoadStep = Step & { at: number };

type Scenario = {
  attribute: string;
  firstPaint: number;
  segments: readonly Segment[];
  steps: Steps<LoadStep>;
};

const opening: [LoadStep, LoadStep] = [
  { at: 0, say: "The HTML starts to arrive and the parser reads it from the top." },
  {
    at: 15,
    say: "It finds the stylesheet and starts downloading app.css. CSS holds back painting, but the parser keeps going.",
  },
];

const downloads: Segment[] = [
  { lane: 1, start: 15, end: 90, kind: "net" },
  { lane: 2, start: 20, end: 120, kind: "net" },
];

const head: Segment = { lane: 0, start: 0, end: 20, kind: "parse", lines: [0, 3] };

export const loads: Record<Loading, Scenario> = {
  block: {
    attribute: "",
    firstPaint: 185,
    segments: [
      head,
      { lane: 0, start: 20, end: 160, kind: "blocked", label: "blocked: waiting for app.js" },
      { lane: 0, start: 160, end: 280, kind: "parse", lines: [4, 10] },
      ...downloads,
      { lane: 3, start: 120, end: 160, kind: "run" },
    ],
    steps: [
      ...opening,
      {
        at: 20,
        say: "It finds a plain <script>. The parser stops: the script could change the page, so nothing after it can be read yet.",
      },
      {
        at: 90,
        say: "app.css arrives. The browser could paint, but the body has not been parsed, so there is nothing to show.",
      },
      { at: 120, say: "app.js arrives and runs. The parser is still waiting." },
      { at: 160, say: "The script is done. The parser carries on from where it stopped." },
      {
        at: 185,
        say: "First paint at 185 ms. The parser spent 140 ms of that waiting on one script.",
      },
      { at: 280, say: "Parsing finishes at 280 ms." },
    ],
  },
  defer: {
    attribute: " defer",
    firstPaint: 95,
    segments: [
      head,
      { lane: 0, start: 20, end: 140, kind: "parse", lines: [4, 10] },
      ...downloads,
      { lane: 3, start: 140, end: 180, kind: "run" },
    ],
    steps: [
      ...opening,
      {
        at: 20,
        say: "It finds <script defer>. The download starts in the background and the parser keeps reading.",
      },
      { at: 90, say: "app.css arrives while the body is being parsed." },
      { at: 95, say: "First paint at 95 ms: the CSS is in and part of the body is ready to show." },
      {
        at: 120,
        say: "app.js arrives. A deferred script waits until the whole document is parsed.",
      },
      { at: 140, say: "Parsing finishes, and only now does app.js run." },
      { at: 180, say: "Done at 180 ms. Same script as before, but first paint came 90 ms sooner." },
    ],
  },
  async: {
    attribute: " async",
    firstPaint: 95,
    segments: [
      head,
      { lane: 0, start: 20, end: 120, kind: "parse", lines: [4, 9] },
      { lane: 0, start: 120, end: 160, kind: "paused", label: "paused" },
      { lane: 0, start: 160, end: 180, kind: "parse", lines: [9, 10] },
      ...downloads,
      { lane: 3, start: 120, end: 160, kind: "run" },
    ],
    steps: [
      ...opening,
      {
        at: 20,
        say: "It finds <script async>. The download starts in the background and the parser keeps reading.",
      },
      { at: 90, say: "app.css arrives while the body is being parsed." },
      { at: 95, say: "First paint at 95 ms, the same as defer." },
      {
        at: 120,
        say: "app.js arrives and runs at once. An async script pauses the parser wherever it happens to be.",
      },
      { at: 160, say: "The script is done and parsing resumes." },
      {
        at: 180,
        say: "Parsing finishes at 180 ms. Async scripts run in arrival order, so keep them for code that depends on nothing else.",
      },
    ],
  },
};

export function parserWaited(segments: readonly Segment[], time: number) {
  return segments
    .filter((segment) => segment.lane === 0 && !segment.lines)
    .reduce((sum, segment) => sum + Math.max(0, Math.min(time, segment.end) - segment.start), 0);
}

export function parserLine(segments: readonly Segment[], time: number) {
  let line = 0;
  for (const segment of segments) {
    if (segment.lane !== 0 || time <= segment.start) {
      continue;
    }
    const [from, to] = segment.lines ?? [3, 3];
    const done = Math.min(1, (time - segment.start) / (segment.end - segment.start));
    line = from + (to - from) * done;
  }
  return line;
}

export function stepAtTime(steps: readonly LoadStep[], time: number) {
  return steps.reduce((found, step, index) => (step.at <= time ? index : found), 0);
}
