import { lessonBySlug } from "./catalog";
import type { Diagram } from "./types";

export const diagrams: Diagram[] = [
  {
    number: "1.1",
    sketch: "flow",
    title: "From keypress to pixels",
    lesson: "what-happens-when-you-type-a-url",
  },
  {
    number: "2.1",
    sketch: "flow",
    title: "Asking around for an address",
    lesson: "dns",
  },
  {
    number: "3.1",
    sketch: "timeline",
    title: "Round trips before the first byte",
    lesson: "tcp-ports-and-tls",
  },
  {
    number: "4.1",
    sketch: "structure",
    title: "The whole conversation in plain text",
    lesson: "http-requests-and-responses",
  },
  {
    number: "5.1",
    sketch: "timeline",
    title: "What blocks the first paint",
    lesson: "how-the-browser-renders-a-page",
  },
  {
    number: "8.1",
    sketch: "structure",
    title: "One process becomes two",
    lesson: "processes-fork-and-exec",
  },
  {
    number: "25.1",
    sketch: "timeline",
    title: "Keystrokes in, calls out",
    lesson: "debounce-vs-throttle",
  },
  {
    number: "27.1",
    sketch: "flow",
    title: "Pretend it worked, then find out",
    lesson: "optimistic-updates-and-rollback",
  },
  {
    number: "28.1",
    sketch: "playground",
    title: "Only render what is on screen",
    lesson: "infinite-scroll-and-virtualization",
  },
  {
    number: "33.1",
    sketch: "race",
    title: "Paging a list that keeps changing",
    lesson: "offset-vs-cursor-pagination",
  },
  {
    number: "33.2",
    sketch: "meter",
    title: "Rows read to serve one page",
    lesson: "offset-vs-cursor-pagination",
  },
  {
    number: "62.1",
    sketch: "timeline",
    title: "Retrying without a stampede",
    lesson: "retries-with-backoff-and-jitter",
  },
  {
    number: "74.1",
    sketch: "structure",
    title: "Change a line, rebuild the layers",
    lesson: "image-layers-and-the-build-cache",
  },
];

export function diagramLesson(diagram: Diagram) {
  return lessonBySlug(diagram.lesson);
}
