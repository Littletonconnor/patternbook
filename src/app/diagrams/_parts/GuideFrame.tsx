import * as stylex from "@stylexjs/stylex";

import { colors, radius, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

const zones = [
  {
    name: "Header",
    text: "The diagram number and what it shows. Tabs on the right switch between scenarios, like TLS 1.2 and 1.3.",
  },
  { name: "Stage", text: "The picture itself. This part is drawn fresh for each lesson." },
  { name: "Narration", text: "One sentence on what just happened. Screen readers announce it." },
  {
    name: "Actions and readouts",
    text: "Buttons that change the stage on the left. Counts of what happened on the right.",
  },
  {
    name: "Transport",
    text: "Reset, step back, play, step forward and speed. Space plays, the arrow keys step.",
  },
] as const;

const styles = stylex.create({
  frame: {
    gap: `${space.s6} ${space.s12}`,
    alignItems: "flex-start",
    display: "flex",
    flexWrap: "wrap",
  },
  mini: {
    gap: space.s2,
    display: "flex",
    flexBasis: 320,
    flexDirection: "column",
    flexGrow: 1,
    maxWidth: 440,
  },
  miniFrame: {
    borderColor: colors.line,
    borderRadius: radius.frame,
    borderStyle: "solid",
    borderWidth: 1,
    overflow: "hidden",
    backgroundColor: colors.surface,
  },
  zone: {
    gap: space.s2,
    paddingInline: space.s3,
    alignItems: "center",
    display: "flex",
    borderTopColor: colors.line,
    borderTopStyle: "solid",
    borderTopWidth: { default: 1, ":first-child": 0 },
    height: 32,
  },
  stage: {
    backgroundColor: colors.sunken,
    backgroundImage: `radial-gradient(${colors.lineStrong} 1px, transparent 1.2px)`,
    backgroundSize: "16px 16px",
    height: 128,
  },
  transport: { backgroundColor: colors.paper },
  num: {
    borderRadius: "50%",
    placeItems: "center",
    backgroundColor: colors.ink,
    color: colors.paper,
    display: "grid",
    flexShrink: 0,
    height: 20,
    width: 20,
  },
  list: {
    margin: 0,
    padding: 0,
    gap: space.s4,
    listStyle: "none",
    display: "flex",
    flexBasis: 360,
    flexDirection: "column",
    flexGrow: 1,
  },
  item: { gap: space.s3, alignItems: "flex-start", display: "flex" },
  text: { display: "flex", flexDirection: "column" },
  strong: { color: colors.ink, fontWeight: 500 },
  muted: { color: colors.inkMuted },
  soft: { color: colors.inkSoft },
});

type Zone = (typeof zones)[number];

function Num({ n }: { n: number }) {
  return (
    <span aria-hidden="true" {...stylex.props(type.tag, styles.num)}>
      {n}
    </span>
  );
}

function ZoneBand({ zone, n }: { zone: Zone; n: number }) {
  return (
    <div
      {...stylex.props(
        styles.zone,
        zone.name === "Stage" && styles.stage,
        zone.name === "Transport" && styles.transport,
      )}
    >
      <Num n={n} />
      <span {...stylex.props(type.labelSmall, styles.muted)}>{zone.name}</span>
    </div>
  );
}

function ZoneItem({ zone, n }: { zone: Zone; n: number }) {
  return (
    <li {...stylex.props(styles.item)}>
      <Num n={n} />
      <span {...stylex.props(styles.text)}>
        <span {...stylex.props(type.control, styles.strong)}>{zone.name}</span>
        <span {...stylex.props(type.small, styles.soft)}>{zone.text}</span>
      </span>
    </li>
  );
}

export function GuideFrame() {
  return (
    <div {...stylex.props(styles.frame)}>
      <div aria-hidden="true" {...stylex.props(styles.mini)}>
        <div {...stylex.props(styles.miniFrame)}>
          {zones.map((zone, i) => (
            <ZoneBand key={zone.name} zone={zone} n={i + 1} />
          ))}
        </div>
        <span {...stylex.props(type.caption, styles.soft)}>
          The caption sits under the frame and says what to look for.
        </span>
      </div>
      <ol {...stylex.props(styles.list)}>
        {zones.map((zone, i) => (
          <ZoneItem key={zone.name} zone={zone} n={i + 1} />
        ))}
      </ol>
    </div>
  );
}
