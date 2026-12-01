"use client";

import * as stylex from "@stylexjs/stylex";
import { Search } from "lucide-react";
import { useRef } from "react";

import { useWindowEvent } from "@/hooks/useWindowEvent";
import { colors, radius, space } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";
import { Icon } from "@/ui/Icon";
import { Kbd } from "@/ui/Kbd";

const styles = stylex.create({
  field: {
    borderColor: { default: colors.line, ":focus-within": colors.lineStrong },
    borderRadius: radius.control,
    borderStyle: "solid",
    borderWidth: 1,
    gap: space.s2,
    paddingInline: space.s2,
    alignItems: "center",
    backgroundColor: colors.surface,
    color: colors.inkMuted,
    display: "flex",
    flexShrink: 0,
    marginInlineEnd: space.s3,
    height: 32,
  },
  input: {
    padding: 0,
    borderWidth: 0,
    outline: "none",
    backgroundColor: "transparent",
    color: colors.ink,
    flexGrow: 1,
    minWidth: 0,
    "::placeholder": { color: colors.inkMuted },
  },
});

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

type SidebarFilterProps = { value: string; onChange: (value: string) => void };

export function SidebarFilter({ value, onChange }: SidebarFilterProps) {
  const input = useRef<HTMLInputElement>(null);

  useWindowEvent("keydown", (event) => {
    const field = input.current;
    if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }
    if (!field || field.offsetParent === null || isTyping(event.target)) {
      return;
    }
    event.preventDefault();
    field.focus();
  });

  return (
    <label {...stylex.props(styles.field)}>
      <Icon icon={Search} size={14} />
      <input
        ref={input}
        type="text"
        aria-label="Filter lessons"
        placeholder="Filter lessons"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            onChange("");
            event.currentTarget.blur();
          }
        }}
        {...stylex.props(type.ui, styles.input)}
      />
      <Kbd>/</Kbd>
    </label>
  );
}
