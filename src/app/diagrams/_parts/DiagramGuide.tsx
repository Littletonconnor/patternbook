import * as stylex from "@stylexjs/stylex";

import { colors, measure, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import { colourCards } from "./ColourSamples";
import { Block, Cards, Rules } from "./GuideCards";
import { GuideFrame } from "./GuideFrame";
import { partCards } from "./PartSamples";

const rules = [
  { name: "Left asks, right answers", text: "The client, or whoever starts, is on the left." },
  { name: "Time runs right or down", text: "Earlier is left of later, or above it." },
  { name: "Lower layers sit lower", text: "Hardware under the OS, the OS under the app." },
  {
    name: "Broken left, fixed right",
    text: "When two versions are compared, the naive one comes first.",
  },
] as const;

const styles = stylex.create({
  root: {
    gap: space.s12,
    display: "flex",
    flexDirection: "column",
    borderTopColor: colors.line,
    borderTopStyle: "solid",
    borderTopWidth: 1,
    paddingTop: space.s12,
    scrollMarginTop: space.s16,
  },
  intro: { gap: space.s2, display: "flex", flexDirection: "column", maxWidth: measure.prose },
  muted: { color: colors.inkMuted },
  soft: { color: colors.inkSoft },
  flat: { margin: 0 },
});

export function DiagramGuide() {
  return (
    <section id="reading" aria-labelledby="reading-title" {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.intro)}>
        <div {...stylex.props(type.label, styles.muted)}>How to read a diagram</div>
        <h2 id="reading-title" {...stylex.props(type.title, styles.flat)}>
          Same frame, same colours, every lesson
        </h2>
        <p {...stylex.props(type.body, styles.soft, styles.flat)}>
          Every diagram on this site is built the same way. Learn the frame, the colours and the
          parts once, and you can read any of them.
        </p>
      </div>
      <Block
        title="The frame"
        intro="Each diagram sits in the same frame. Only the stage changes from lesson to lesson."
      >
        <GuideFrame />
      </Block>
      <Block
        title="Six colours, each with one meaning"
        intro="A colour describes what is happening to a thing in this step, not what the thing is. The same server can be ink, then blue while it works, then green when it answers."
      >
        <Cards cards={colourCards} wide />
      </Block>
      <Block
        title="Seven parts"
        intro="Every stage is drawn from the same seven parts, so a request in one lesson looks like a request in every other."
      >
        <Cards cards={partCards} />
      </Block>
      <Block
        title="Where things go"
        intro="Layout follows a few fixed rules, so position tells you something too."
      >
        <Rules rules={rules} />
      </Block>
    </section>
  );
}
