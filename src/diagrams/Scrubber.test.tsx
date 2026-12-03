import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { page, userEvent } from "vitest/browser";

import { Stepped } from "./stepped.fixture";

const slider = () => page.getByRole("slider", { name: "Step" });

test("says which step it is on, in numbers and in words", async () => {
  await render(<Stepped />);

  await expect.element(slider()).toHaveAttribute("aria-valuenow", "1");
  await expect.element(slider()).toHaveAttribute("aria-valuemax", "4");
  await expect.element(slider()).toHaveAttribute("aria-valuetext", "Step 1 of 4");
});

test("arrow keys move one step and stop at either end", async () => {
  await render(<Stepped />);
  await slider().click({ position: { x: 1, y: 14 } });

  await userEvent.keyboard("{ArrowRight}{ArrowUp}");
  await expect.element(slider()).toHaveAttribute("aria-valuenow", "3");

  await userEvent.keyboard("{ArrowLeft}{ArrowDown}{ArrowLeft}");
  await expect.element(slider()).toHaveAttribute("aria-valuenow", "1");
});

test("Home and End jump to the first and last step", async () => {
  await render(<Stepped />);
  await slider().click({ position: { x: 1, y: 14 } });

  await userEvent.keyboard("{End}");
  await expect.element(slider()).toHaveAttribute("aria-valuenow", "4");
  await expect.element(page.getByText("Step 4 / 4")).toBeVisible();

  await userEvent.keyboard("{Home}");
  await expect.element(slider()).toHaveAttribute("aria-valuenow", "1");
});

test("a click on the track jumps to the nearest step", async () => {
  await render(<Stepped />);
  const box = slider().element().getBoundingClientRect();

  await slider().click({ position: { x: box.width * 0.7, y: 14 } });

  await expect.element(slider()).toHaveAttribute("aria-valuenow", "3");
});

test("arrow keys on the scrubber move it once, not the diagram as well", async () => {
  await render(<Stepped />);
  await slider().click({ position: { x: 1, y: 14 } });

  await userEvent.keyboard("{ArrowRight}");

  await expect.element(page.getByText("Step 2 / 4")).toBeVisible();
});
