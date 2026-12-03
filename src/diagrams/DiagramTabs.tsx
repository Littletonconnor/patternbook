"use client";

import * as stylex from "@stylexjs/stylex";

import { ToggleGroup } from "@/ui/ToggleGroup";

const styles = stylex.create({
  scroll: { scrollbarWidth: "none", maxWidth: "100%", overflowX: "auto" },
});

type Tab<T extends string> = { value: T; label: string };

export type TabsProps<T extends string> = {
  label: string;
  tabs:
    | readonly [Tab<T>, Tab<T>]
    | readonly [Tab<T>, Tab<T>, Tab<T>]
    | readonly [Tab<T>, Tab<T>, Tab<T>, Tab<T>];
  value: T;
  onChange: (value: T) => void;
};

export function DiagramTabs<T extends string>({ label, tabs, value, onChange }: TabsProps<T>) {
  return (
    <div {...stylex.props(styles.scroll)}>
      <ToggleGroup aria-label={label} options={tabs} value={value} onValueChange={onChange} />
    </div>
  );
}
