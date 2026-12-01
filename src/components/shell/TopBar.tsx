"use client";

import * as stylex from "@stylexjs/stylex";
import { Menu } from "lucide-react";
import type { Route } from "next";
import type { ReactNode } from "react";

import { colors, measure, space } from "@/tokens/tokens.stylex";
import { Drawer } from "@/ui/Drawer";
import { IconButton } from "@/ui/IconButton";
import { Link } from "@/ui/Link";

import { Brand } from "./Brand";

const WIDE = "@media (min-width: 768px)";

const styles = stylex.create({
  bar: {
    gap: space.s6,
    paddingBlock: space.s3,
    paddingInline: {
      [WIDE]: `max(${space.s6}, calc((100% - ${measure.page}) / 2 + ${space.s6}))`,
      default: space.s4,
    },
    alignItems: "center",
    backgroundColor: colors.paper,
    boxSizing: "border-box",
    display: "flex",
    borderBottomColor: colors.line,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    height: 57,
  },
  fluid: { paddingInline: space.s4 },
  nav: { gap: space.s6, display: { [WIDE]: "flex", default: "none" } },
  end: { alignItems: "center", display: "flex", marginInlineStart: "auto" },
  menu: { display: { [WIDE]: "none", default: "flex" } },
  drawerNav: { gap: space.s3, display: "flex", flexDirection: "column", paddingBottom: space.s4 },
});

export type Section = "lessons" | "diagrams" | "about";

const links: { section: Section; label: string; href: Route }[] = [
  { section: "lessons", label: "Lessons", href: "/lessons" },
  { section: "diagrams", label: "Diagrams", href: "/diagrams" },
  { section: "about", label: "About", href: "/about" },
];

type TopBarProps = {
  current?: Section | undefined;
  drawer?: ReactNode;
  fluid?: boolean;
};

export function TopBar({ current, drawer, fluid = false }: TopBarProps) {
  const nav = links.map((link) => (
    <Link key={link.section} variant="nav" href={link.href} current={link.section === current}>
      {link.label}
    </Link>
  ));

  return (
    <header {...stylex.props(styles.bar, fluid && styles.fluid)}>
      <Brand />
      <div {...stylex.props(styles.end)}>
        <nav aria-label="Main" {...stylex.props(styles.nav)}>
          {nav}
        </nav>
        <span {...stylex.props(styles.menu)}>
          <Drawer
            title="Menu"
            trigger={<IconButton icon={Menu} label="Open menu" variant="ghost" />}
          >
            <nav aria-label="Main" {...stylex.props(styles.drawerNav)}>
              {nav}
            </nav>
            {drawer}
          </Drawer>
        </span>
      </div>
    </header>
  );
}
