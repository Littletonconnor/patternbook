import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import { colors, measure, radius, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

const styles = stylex.create({
  block: { gap: space.s6, display: "flex", flexDirection: "column" },
  head: { gap: space.s1, display: "flex", flexDirection: "column", maxWidth: measure.prose },
  strong: { color: colors.ink, fontWeight: 500 },
  soft: { color: colors.inkSoft },
  flat: { margin: 0 },
  grid: {
    margin: 0,
    padding: 0,
    gap: space.s4,
    listStyle: "none",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(min(240px, 100%), 1fr))",
  },
  wide: { gridTemplateColumns: "repeat(auto-fill, minmax(min(320px, 100%), 1fr))" },
  card: {
    borderColor: colors.line,
    borderRadius: radius.frame,
    borderStyle: "solid",
    borderWidth: 1,
    overflow: "hidden",
    backgroundColor: colors.surface,
    display: "flex",
    flexDirection: "column",
  },
  sample: {
    alignItems: "center",
    backgroundColor: colors.sunken,
    backgroundImage: `radial-gradient(${colors.lineStrong} 1px, transparent 1.2px)`,
    backgroundSize: "16px 16px",
    display: "flex",
    justifyContent: "center",
    height: 96,
  },
  text: {
    padding: space.s4,
    gap: space.s1,
    display: "flex",
    flexDirection: "column",
    borderTopColor: colors.line,
    borderTopStyle: "solid",
    borderTopWidth: 1,
  },
  rule: { padding: space.s4 },
});

type BlockProps = { title: string; intro: string; children: ReactNode };

export function Block({ title, intro, children }: BlockProps) {
  return (
    <div {...stylex.props(styles.block)}>
      <div {...stylex.props(styles.head)}>
        <h3 {...stylex.props(type.body, styles.strong, styles.flat)}>{title}</h3>
        <p {...stylex.props(type.small, styles.soft, styles.flat)}>{intro}</p>
      </div>
      {children}
    </div>
  );
}

type Card = { sample: ReactNode; name: string; text: string };

export function Cards({ cards, wide = false }: { cards: readonly Card[]; wide?: boolean }) {
  return (
    <ul {...stylex.props(styles.grid, wide && styles.wide)}>
      {cards.map((card) => (
        <li key={card.name} {...stylex.props(styles.card)}>
          <div aria-hidden="true" {...stylex.props(styles.sample)}>
            {card.sample}
          </div>
          <div {...stylex.props(styles.text)}>
            <span {...stylex.props(type.body, styles.strong)}>{card.name}</span>
            <span {...stylex.props(type.small, styles.soft)}>{card.text}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

type Rule = { name: string; text: string };

export function Rules({ rules }: { rules: readonly Rule[] }) {
  return (
    <ul {...stylex.props(styles.grid)}>
      {rules.map((rule) => (
        <li key={rule.name} {...stylex.props(styles.card, styles.rule)}>
          <span {...stylex.props(type.body, styles.strong)}>{rule.name}</span>
          <span {...stylex.props(type.small, styles.soft)}>{rule.text}</span>
        </li>
      ))}
    </ul>
  );
}
