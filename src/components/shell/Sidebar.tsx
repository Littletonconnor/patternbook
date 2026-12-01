"use client";

import * as stylex from "@stylexjs/stylex";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { lessonSlugFromPath } from "@/content/catalog";
import type { LessonSlug, TopicSlug } from "@/content/catalog";
import type { Lesson, Topic } from "@/content/types";
import { useReadLessons } from "@/hooks/useReadLessons";
import { colors, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import { SidebarFilter } from "./SidebarFilter";
import { SidebarHeader } from "./SidebarHeader";
import { SidebarTopic } from "./SidebarTopic";

const styles = stylex.create({
  aside: {
    gap: space.s3,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    paddingInlineStart: space.s3,
    height: "100%",
    paddingBottom: space.s4,
    paddingTop: space.s4,
    width: "100%",
  },
  topics: {
    gap: 1,
    overscrollBehavior: "contain",
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    paddingInlineEnd: space.s3,
    scrollbarColor: `${colors.line} transparent`,
    scrollbarWidth: "thin",
    minHeight: 0,
    overflowY: "auto",
  },
  empty: { margin: 0, paddingBlock: space.s2, paddingInline: 10, color: colors.inkMuted },
  footer: {
    gap: space.s2,
    paddingInline: space.s2,
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
    marginInlineEnd: space.s3,
    borderTopColor: colors.line,
    borderTopStyle: "solid",
    borderTopWidth: 1,
    paddingTop: space.s3,
  },
  counts: { margin: 0, color: colors.inkMuted, display: "flex", justifyContent: "space-between" },
  track: { borderRadius: 1, backgroundColor: colors.line, height: 2 },
  fill: { borderRadius: 1, backgroundColor: colors.ink, height: 2 },
});

const progress = stylex.create({
  width: (share: number) => ({ width: `${share * 100}%` }),
});

type SidebarProps = {
  topics: readonly Topic[];
  currentSlug?: LessonSlug;
};

type VisibleTopic = { topic: Topic; number: number; lessons: readonly Lesson[] };

function visibleTopics(topics: readonly Topic[], query: string): VisibleTopic[] {
  const needle = query.trim().toLowerCase();
  return topics
    .map((topic, i) => ({
      topic,
      number: i + 1,
      lessons: needle
        ? topic.lessons.filter((lesson) => lesson.title.toLowerCase().includes(needle))
        : topic.lessons,
    }))
    .filter((t) => t.lessons.length > 0);
}

function countLessons(topics: readonly Topic[], read: ReadonlySet<LessonSlug>) {
  const lessons = topics.flatMap((t) => t.lessons);
  return { total: lessons.length, read: lessons.filter((l) => read.has(l.slug)).length };
}

function useOpenTopics(topics: readonly Topic[], currentSlug: LessonSlug | undefined) {
  const topicOfCurrent = topics.find((t) => t.lessons.some((l) => l.slug === currentSlug))?.slug;
  const [open, setOpen] = useState<ReadonlySet<TopicSlug>>(
    () => new Set(topicOfCurrent ? [topicOfCurrent] : []),
  );
  const [openedFor, setOpenedFor] = useState(topicOfCurrent);
  if (topicOfCurrent !== openedFor) {
    setOpenedFor(topicOfCurrent);
    if (topicOfCurrent && !open.has(topicOfCurrent)) {
      setOpen(new Set([...open, topicOfCurrent]));
    }
  }

  function toggle(slug: TopicSlug, isOpen: boolean) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (isOpen) {
        next.add(slug);
      } else {
        next.delete(slug);
      }
      return next;
    });
  }

  return { open, toggle, collapseAll: () => setOpen(new Set()) };
}

export function Sidebar({ topics, currentSlug: slugProp }: SidebarProps) {
  const { read } = useReadLessons();
  const pathname = usePathname();
  const currentSlug = slugProp ?? lessonSlugFromPath(pathname);
  const { open, toggle, collapseAll } = useOpenTopics(topics, currentSlug);
  const [query, setQuery] = useState("");
  const filtering = query.trim() !== "";
  const visible = visibleTopics(topics, query);
  const counts = countLessons(topics, read);

  return (
    <aside aria-label="Lessons" {...stylex.props(styles.aside)}>
      <SidebarHeader canCollapse={open.size > 0} onCollapseAll={collapseAll} />
      <SidebarFilter value={query} onChange={setQuery} />
      <nav {...stylex.props(styles.topics)}>
        {visible.length === 0 && <p {...stylex.props(type.ui, styles.empty)}>No lessons match.</p>}
        {visible.map(({ topic, number, lessons }) => (
          <SidebarTopic
            key={topic.slug}
            topic={topic}
            number={number}
            lessons={lessons}
            open={filtering || open.has(topic.slug)}
            onOpenChange={(next) => toggle(topic.slug, next)}
            currentSlug={currentSlug}
            read={read}
          />
        ))}
      </nav>
      <div {...stylex.props(styles.footer)}>
        <p {...stylex.props(type.tag, styles.counts)}>
          <span>
            {counts.read} of {counts.total} read
          </span>
          <span>{topics.length} topics</span>
        </p>
        <div aria-hidden="true" {...stylex.props(styles.track)}>
          <div
            {...stylex.props(
              styles.fill,
              progress.width(counts.total === 0 ? 0 : counts.read / counts.total),
            )}
          />
        </div>
      </div>
    </aside>
  );
}
