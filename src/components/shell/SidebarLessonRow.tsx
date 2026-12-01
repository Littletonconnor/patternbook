import * as stylex from "@stylexjs/stylex";
import { Check } from "lucide-react";

import { lessonHref } from "@/content/types";
import type { Lesson } from "@/content/types";
import { colors, motion } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";
import { Icon } from "@/ui/Icon";
import { RowLink } from "@/ui/RowLink";

const styles = stylex.create({
  item: { position: "relative" },
  tick: {
    borderRadius: 1,
    backgroundColor: colors.ink,
    position: "absolute",
    bottom: 7,
    left: -5.5,
    top: 7,
    width: 2,
  },
  truncate: {
    overflow: "hidden",
    flexGrow: 1,
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    minWidth: 0,
  },
  row: {
    borderRadius: 6,
    gap: 10,
    paddingInline: 10,
    alignItems: "center",
    backgroundColor: "transparent",
    color: colors.inkSoft,
    display: "flex",
    outlineColor: colors.focus,
    outlineOffset: -2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    textDecorationLine: "none",
    transitionDuration: motion.press,
    transitionProperty: "background-color, color",
    height: 30,
  },
  current: {
    backgroundColor: { default: colors.line, ":hover": colors.line },
    color: { default: colors.ink, ":hover": colors.ink },
    fontWeight: 500,
  },
  planned: { color: colors.inkMuted },
  marker: {
    alignItems: "center",
    color: colors.inkMuted,
    display: "inline-flex",
    flexShrink: 0,
    fontWeight: 400,
    width: 28,
  },
  markerCurrent: { color: colors.ink },
  markerRead: { color: colors.sound },
});

type SidebarLessonRowProps = {
  lesson: Lesson;
  marker: string;
  isCurrent: boolean;
  isRead: boolean;
};

export function SidebarLessonRow({ lesson, marker, isCurrent, isRead }: SidebarLessonRowProps) {
  const contents = (
    <>
      <span
        aria-hidden={isRead ? undefined : true}
        {...stylex.props(
          type.tag,
          styles.marker,
          isCurrent && styles.markerCurrent,
          isRead && styles.markerRead,
        )}
      >
        {isRead ? <Icon icon={Check} size={12} label="Read" /> : marker}
      </span>
      <span title={lesson.title} {...stylex.props(styles.truncate)}>
        {lesson.title}
      </span>
    </>
  );

  return (
    <div {...stylex.props(styles.item)}>
      {isCurrent && <span aria-hidden="true" {...stylex.props(styles.tick)} />}
      {lesson.status === "planned" ? (
        <span
          aria-current={isCurrent ? "page" : undefined}
          {...stylex.props(type.ui, styles.row, styles.planned, isCurrent && styles.current)}
        >
          {contents}
        </span>
      ) : (
        <RowLink href={lessonHref(lesson)} size="compact" current={isCurrent}>
          {contents}
        </RowLink>
      )}
    </div>
  );
}
