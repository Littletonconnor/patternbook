"use client";

import * as stylex from "@stylexjs/stylex";
import { Pause, Play, RotateCcw, StepBack, StepForward } from "lucide-react";

import { colors, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";
import { Button } from "@/ui/Button";
import { IconButton } from "@/ui/IconButton";

import type { Step } from "./clock";
import { Scrubber } from "./Scrubber";
import type { Timeline } from "./useTimeline";

const PHONE = "@media (max-width: 639px)";

const styles = stylex.create({
  bar: {
    gap: space.s2,
    paddingBlock: space.s2,
    paddingInline: space.s3,
    alignItems: "center",
    display: "flex",
    borderTopColor: colors.line,
    borderTopStyle: "solid",
    borderTopWidth: 1,
  },
  buttons: { gap: space.s1, display: "flex" },
  scrubber: {
    paddingInline: space.s2,
    display: { [PHONE]: "none", default: "flex" },
    flexGrow: 1,
  },
  spacer: { display: { [PHONE]: "block", default: "none" }, flexGrow: 1 },
  speed: { minWidth: 48 },
});

export function Transport<S extends Step>({ timeline }: { timeline: Timeline<S> }) {
  const last = timeline.steps.length - 1;
  return (
    <div {...stylex.props(styles.bar)}>
      <div {...stylex.props(styles.buttons)}>
        <IconButton
          variant="ghost"
          size="small"
          icon={RotateCcw}
          label="Reset"
          onClick={timeline.reset}
        />
        <IconButton
          variant="ghost"
          size="small"
          icon={StepBack}
          label="Step back"
          disabled={timeline.index === 0}
          onClick={timeline.back}
        />
        <IconButton
          variant="secondary"
          size="small"
          icon={timeline.playing ? Pause : Play}
          label={timeline.playing ? "Pause" : "Play"}
          onClick={timeline.toggle}
        />
        <IconButton
          variant="ghost"
          size="small"
          icon={StepForward}
          label="Step forward"
          disabled={timeline.index >= last}
          onClick={timeline.forward}
        />
      </div>
      <div {...stylex.props(styles.scrubber)}>
        <Scrubber timeline={timeline} />
      </div>
      <span {...stylex.props(styles.spacer)} />
      <div {...stylex.props(type.number, styles.speed)}>
        <Button
          variant="ghost"
          size="small"
          aria-label={`Speed ${timeline.speed}×. Change speed`}
          onClick={timeline.cycleSpeed}
        >
          {timeline.speed}×
        </Button>
      </div>
    </div>
  );
}
