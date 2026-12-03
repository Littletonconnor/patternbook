import { expect, test } from "vitest";

import { byteCount, exchanges, exchangeSteps, responseBytes } from "./exchanges";

test("each line counts its characters plus the CRLF that ends it", () => {
  expect(byteCount([{ name: "Host: ", value: "example.com", part: 1 }])).toBe(19);
  expect(byteCount([{ name: "", part: 2 }])).toBe(2);
});

test("a 304 sends no body, so it is far smaller than the 200 it replaces", () => {
  expect(responseBytes("revalidate")).toBeLessThan(100);
  expect(responseBytes("get")).toBeGreaterThan(1384);
});

test("every example has one note for each step after the first", () => {
  for (const { notes } of Object.values(exchanges)) {
    expect(notes).toHaveLength(exchangeSteps.length - 1);
  }
});

test("revalidation sends back the ETag the first response gave", () => {
  const etag = exchanges.get.response.find((line) => line.name === "ETag: ")?.value;
  const asked = exchanges.revalidate.request.find((line) => line.name === "If-None-Match: ")?.value;
  expect(asked).toBe(etag);
});
