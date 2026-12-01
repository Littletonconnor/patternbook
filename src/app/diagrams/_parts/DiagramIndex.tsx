"use client";

import * as stylex from "@stylexjs/stylex";
import { useState } from "react";

import type { Diagram, Lesson, Topic } from "@/content/types";
import { colors, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";
import { ToggleGroup } from "@/ui/ToggleGroup";

import { DiagramCard } from "./DiagramCard";

const styles = stylex.create({
  root: { gap: space.s6, display: "flex", flexDirection: "column" },
  filter: {
    marginInline: `calc(-1 * ${space.s4})`,
    paddingInline: space.s4,
    scrollbarWidth: "none",
    overflowX: "auto",
  },
  count: { color: colors.inkMuted, marginInlineStart: space.s2 },
  grid: {
    gap: space.s4,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(min(320px, 100%), 1fr))",
  },
});

type Entry = {
  diagram: Diagram;
  lesson: Pick<Lesson, "number" | "slug" | "title">;
  topic: Pick<Topic, "slug" | "title">;
};

export function DiagramIndex({ entries }: { entries: readonly Entry[] }) {
  const [filter, setFilter] = useState<string>("all");

  const topics = entries
    .map((entry) => entry.topic)
    .filter((topic, i, all) => all.findIndex((t) => t.slug === topic.slug) === i);
  const options = [
    { value: "all", label: "All", count: entries.length },
    ...topics.map((topic) => ({
      value: topic.slug,
      label: topic.title,
      count: entries.filter((entry) => entry.topic.slug === topic.slug).length,
    })),
  ].map(({ value, label, count }) => ({
    value,
    label: (
      <>
        {label}
        <span {...stylex.props(type.number, styles.count)}>{count}</span>
      </>
    ),
  }));

  const shown = entries.filter((entry) => filter === "all" || entry.topic.slug === filter);

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.filter)}>
        <ToggleGroup
          aria-label="Filter by topic"
          options={options}
          value={filter}
          onValueChange={setFilter}
        />
      </div>
      <div {...stylex.props(styles.grid)}>
        {shown.map((entry) => (
          <DiagramCard key={entry.diagram.number} diagram={entry.diagram} lesson={entry.lesson} />
        ))}
      </div>
    </div>
  );
}
