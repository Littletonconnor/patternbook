"use client";

import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import { colors, measure, radius, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import type { Step } from "./clock";
import { ControlBar } from "./ControlBar";
import type { Action, Readout, UpToThree } from "./ControlBar";
import { Narration } from "./Narration";
import { Transport } from "./Transport";
import { useStepKeys } from "./useStepKeys";
import type { Timeline } from "./useTimeline";

const styles = stylex.create({
  figure: {
    margin: 0,
    gap: space.s3,
    display: "flex",
    flexDirection: "column",
    maxWidth: measure.diagram,
    width: "100%",
  },
  frame: {
    borderColor: colors.line,
    borderRadius: radius.frame,
    borderStyle: "solid",
    borderWidth: 1,
    overflow: "hidden",
    backgroundColor: colors.surface,
    outlineColor: colors.focus,
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
  },
  header: {
    gap: `${space.s2} ${space.s3}`,
    paddingBlock: space.s1,
    paddingInline: space.s4,
    alignItems: "center",
    boxSizing: "border-box",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    borderBottomColor: colors.line,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    minHeight: 46,
  },
  heading: {
    gap: space.s3,
    paddingBlock: space.s2,
    alignItems: "baseline",
    display: "flex",
    flexShrink: 0,
    maxWidth: "100%",
  },
  number: { color: colors.inkMuted, flexShrink: 0 },
  title: { color: colors.ink },
  extra: { display: "flex", whiteSpace: "nowrap", maxWidth: "100%", minWidth: 0 },
  caption: { margin: 0, color: colors.inkSoft, textWrap: "pretty" },
  captionNumber: { color: colors.ink, fontWeight: 500, marginInlineEnd: space.s2 },
});

type FrameProps<S extends Step> = {
  number: string;
  title: string;
  header?: ReactNode;
  timeline?: Timeline<S>;
  actions?: UpToThree<Action>;
  readouts?: UpToThree<Readout>;
  choice?: ReactNode;
  caption: string;
  children: ReactNode;
};

export function DiagramFrame<S extends Step>({
  number,
  title,
  header,
  timeline,
  actions = [],
  readouts = [],
  choice,
  caption,
  children,
}: FrameProps<S>) {
  const frame = useStepKeys<HTMLDivElement>(timeline);
  return (
    <figure {...stylex.props(styles.figure)}>
      <div
        role="group"
        aria-label={`Diagram ${number}: ${title}`}
        aria-keyshortcuts={timeline && "Space ArrowLeft ArrowRight"}
        tabIndex={timeline && 0}
        ref={frame}
        {...stylex.props(styles.frame)}
      >
        <div {...stylex.props(styles.header)}>
          <div {...stylex.props(styles.heading)}>
            <span {...stylex.props(type.label, styles.number)}>Diagram {number}</span>
            <span {...stylex.props(type.control, styles.title)}>{title}</span>
          </div>
          {header && <div {...stylex.props(styles.extra)}>{header}</div>}
        </div>
        {children}
        {timeline && (
          <Narration
            number={timeline.index + 1}
            count={timeline.steps.length}
            say={timeline.step.say}
          />
        )}
        <ControlBar actions={actions} readouts={readouts} choice={choice} />
        {timeline && <Transport timeline={timeline} />}
      </div>
      <figcaption {...stylex.props(type.small, styles.caption)}>
        <span {...stylex.props(styles.captionNumber)}>Diagram {number}</span>
        {caption}
      </figcaption>
    </figure>
  );
}
