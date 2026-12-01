import type { LessonSlug } from "@/content/catalog";
import type { DiagramSketchName } from "@/content/types";

import { DiagramSketch } from "./DiagramSketch";

const bySlug: Partial<Record<LessonSlug, DiagramSketchName>> = {
  "debounce-vs-throttle": "timeline",
  "optimistic-updates-and-rollback": "flow",
  "infinite-scroll-and-virtualization": "playground",
  "offset-vs-cursor-pagination": "race",
  "a-container-is-just-a-process": "structure",
};

export function Thumbnail({ slug }: { slug: LessonSlug }) {
  return <DiagramSketch sketch={bySlug[slug] ?? "flow"} />;
}
