import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { page } from "vitest/browser";

import { DiagramIndex } from "./DiagramIndex";

const web = { slug: "how-the-web-works", title: "How the web works" } as const;
const data = { slug: "data-on-the-client", title: "Data on the client" } as const;

const entries = [
  {
    diagram: { number: "2.1", sketch: "flow", title: "Resolve a name", lesson: "dns" },
    lesson: { number: 2, slug: "dns", title: "DNS" },
    topic: web,
  },
  {
    diagram: {
      number: "3.1",
      sketch: "flow",
      title: "The TLS handshake",
      lesson: "tcp-ports-and-tls",
    },
    lesson: { number: 3, slug: "tcp-ports-and-tls", title: "TCP, ports and TLS" },
    topic: web,
  },
  {
    diagram: {
      number: "25.1",
      sketch: "timeline",
      title: "Keystrokes in, calls out",
      lesson: "debounce-vs-throttle",
    },
    lesson: { number: 25, slug: "debounce-vs-throttle", title: "Debounce vs throttle" },
    topic: data,
  },
] as const;

const filter = page.getByRole("group", { name: "Filter by topic" });

test("offers only the topics that have diagrams, with a count for each", async () => {
  await render(<DiagramIndex entries={entries} />);

  await expect
    .element(filter.getByRole("button", { name: /^All\s*3$/ }))
    .toHaveAttribute("aria-pressed", "true");
  await expect
    .element(filter.getByRole("button", { name: /^How the web works\s*2$/ }))
    .toBeVisible();
  await expect
    .element(filter.getByRole("button", { name: /^Data on the client\s*1$/ }))
    .toBeVisible();
  await expect.element(filter.getByRole("button", { name: /Docker/ })).not.toBeInTheDocument();
});

test("shows only the chosen topic, and every diagram again under All", async () => {
  await render(<DiagramIndex entries={entries} />);

  await filter.getByRole("button", { name: /^Data on the client\s*1$/ }).click();

  await expect.element(page.getByRole("link", { name: /Keystrokes in/ })).toBeVisible();
  await expect.element(page.getByRole("link", { name: /Resolve a name/ })).not.toBeInTheDocument();

  await filter.getByRole("button", { name: /^All\s*3$/ }).click();

  await expect.element(page.getByRole("link", { name: /Resolve a name/ })).toBeVisible();
});

test("links each diagram to its lesson", async () => {
  await render(<DiagramIndex entries={entries} />);

  await expect
    .element(page.getByRole("link", { name: /The TLS handshake/ }))
    .toHaveAttribute("href", "/lessons/tcp-ports-and-tls");
});
