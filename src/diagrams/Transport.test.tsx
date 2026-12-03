import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { page } from "vitest/browser";

import { sayings, Stepped } from "./stepped.fixture";

const button = (name: string) => page.getByRole("button", { name, exact: true });
const narration = () => page.getByText(/^Step \d+ \/ 4$/);

test("starts on the first step with step back turned off", async () => {
  await render(<Stepped />);

  await expect.element(narration()).toHaveTextContent("Step 1 / 4");
  await expect.element(page.getByText(sayings[0])).toBeVisible();
  await expect.element(button("Step back")).toBeDisabled();
});

test("steps forward and back one step at a time", async () => {
  await render(<Stepped />);

  await button("Step forward").click();
  await button("Step forward").click();
  await expect.element(page.getByText(sayings[2])).toBeVisible();

  await button("Step back").click();
  await expect.element(narration()).toHaveTextContent("Step 2 / 4");
  await expect.element(page.getByText(sayings[1])).toBeVisible();
});

test("turns step forward off on the last step", async () => {
  await render(<Stepped />);

  for (const _ of sayings.slice(1)) {
    await button("Step forward").click();
  }

  await expect.element(narration()).toHaveTextContent("Step 4 / 4");
  await expect.element(button("Step forward")).toBeDisabled();
});

test("reset goes back to the first step", async () => {
  await render(<Stepped />);
  await button("Step forward").click();
  await button("Step forward").click();

  await button("Reset").click();

  await expect.element(narration()).toHaveTextContent("Step 1 / 4");
});

test("play runs through every step and stops on the last", async () => {
  await render(<Stepped />);

  await button("Play").click();
  await expect.element(button("Pause")).toBeVisible();

  await expect.element(narration(), { timeout: 8000 }).toHaveTextContent("Step 4 / 4");
  await expect.element(button("Play")).toBeVisible();
});

test("pause stops the diagram where it is", async () => {
  await render(<Stepped />);

  await button("Play").click();
  await expect.element(narration(), { timeout: 4000 }).toHaveTextContent("Step 2 / 4");
  await button("Pause").click();

  await expect.element(button("Play")).toBeVisible();
  await expect.element(narration()).not.toHaveTextContent("Step 4 / 4");
});

test("play on the last step starts again from the first", async () => {
  await render(<Stepped />);
  for (const _ of sayings.slice(1)) {
    await button("Step forward").click();
  }

  await button("Play").click();

  await expect.element(button("Pause")).toBeVisible();
  await expect.element(page.getByText(sayings[0])).toBeVisible();
});

test("the speed button cycles through 0.5, 1, 2 and 4 times", async () => {
  await render(<Stepped />);
  const speed = page.getByRole("button", { name: /^Speed/ });

  await expect.element(speed).toHaveTextContent("1×");
  for (const next of ["2×", "4×", "0.5×", "1×"]) {
    await speed.click();
    await expect.element(speed).toHaveTextContent(next);
  }
});
