import * as stylex from "@stylexjs/stylex";

import type { LessonSlug } from "@/content/catalog";
import type { Lesson, Topic } from "@/content/types";
import { colors, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@/ui/Collapsible";

import { SidebarLessonRow } from "./SidebarLessonRow";

const OPEN = ":is([data-panel-open])";

const styles = stylex.create({
  number: {
    color: { default: colors.inkMuted, [stylex.when.ancestor(OPEN)]: colors.ink },
    flexShrink: 0,
    width: 18,
  },
  truncate: {
    overflow: "hidden",
    flexGrow: 1,
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    minWidth: 0,
  },
  lessons: {
    gap: 1,
    borderInlineStartColor: colors.line,
    borderInlineStartStyle: "solid",
    borderInlineStartWidth: 1,
    display: "flex",
    flexDirection: "column",
    marginInlineStart: 18,
    paddingInlineStart: space.s1,
    marginBottom: space.s2,
    marginTop: 2,
  },
});

type SidebarTopicProps = {
  topic: Topic;
  number: number;
  lessons: readonly Lesson[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentSlug: LessonSlug | undefined;
  read: ReadonlySet<LessonSlug>;
};

export function SidebarTopic({
  topic,
  number,
  lessons,
  open,
  onOpenChange,
  currentSlug,
  read,
}: SidebarTopicProps) {
  const readHere = topic.lessons.filter((lesson) => read.has(lesson.slug)).length;
  return (
    <Collapsible open={open} onOpenChange={onOpenChange}>
      <CollapsibleTrigger
        chevron="end"
        meta={open ? `${readHere}/${topic.lessons.length}` : topic.lessons.length}
      >
        <span aria-hidden="true" {...stylex.props(type.tag, styles.number)}>
          {String(number).padStart(2, "0")}
        </span>
        <span title={topic.title} {...stylex.props(styles.truncate)}>
          {topic.title}
        </span>
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <div {...stylex.props(styles.lessons)}>
          {lessons.map((lesson) => (
            <SidebarLessonRow
              key={lesson.slug}
              lesson={lesson}
              marker={`${number}.${topic.lessons.indexOf(lesson) + 1}`}
              isCurrent={lesson.slug === currentSlug}
              isRead={read.has(lesson.slug)}
            />
          ))}
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
