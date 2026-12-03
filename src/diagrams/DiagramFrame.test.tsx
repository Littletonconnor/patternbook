import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { page, userEvent } from "vitest/browser";

import { Stepped } from "./stepped.fixture";

const frame = () => page.getByRole("group", { name: "Diagram 9.9: Test diagram" });
const narration = () => page.getByText(/^Step \d+ \/ 4$/);

test("the frame takes focus and the arrow keys step through it", async () => {
  await render(<Stepped />);
  frame().element().focus();

  await userEvent.keyboard("{ArrowRight}{ArrowRight}");
  await expect.element(narration()).toHaveTextContent("Step 3 / 4");

  await userEvent.keyboard("{ArrowLeft}");
  await expect.element(narration()).toHaveTextContent("Step 2 / 4");
});

test("the arrow keys also step while a transport button has focus", async () => {
  await render(<Stepped />);
  await page.getByRole("button", { name: "Reset" }).click();

  await userEvent.keyboard("{ArrowRight}");

  await expect.element(narration()).toHaveTextContent("Step 2 / 4");
});

test("space on the frame plays and pauses", async () => {
  await render(<Stepped />);
  frame().element().focus();

  await userEvent.keyboard(" ");
  await expect.element(page.getByRole("button", { name: "Pause" })).toBeVisible();

  await userEvent.keyboard(" ");
  await expect.element(page.getByRole("button", { name: "Play" })).toBeVisible();
});

test("space on a transport button presses that button and does not also play", async () => {
  await render(<Stepped />);
  page.getByRole("button", { name: "Step forward" }).element().focus();

  await userEvent.keyboard(" ");

  await expect.element(narration()).toHaveTextContent("Step 2 / 4");
  await expect.element(page.getByRole("button", { name: "Play" })).toBeVisible();
});

test("the narration is announced as the step changes", async () => {
  await render(<Stepped />);

  await expect.element(page.getByText("First step.")).toHaveAttribute("aria-live", "polite");
});
