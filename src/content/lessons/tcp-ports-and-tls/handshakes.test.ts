import { expect, test } from "vitest";

import { groupsOf, handshakeSteps, protocols } from "./handshakes";

test("round trips before the first byte: 2 for HTTP, 4 for TLS 1.2, 3 for TLS 1.3", () => {
  expect(handshakeSteps("http").length - 1).toBe(4);
  expect(handshakeSteps("tls12").length - 1).toBe(8);
  expect(handshakeSteps("tls13").length - 1).toBe(6);
});

test("messages alternate direction, one flight per step", () => {
  for (const { flights } of Object.values(protocols)) {
    flights.forEach((flight, index) => expect(flight.toServer).toBe(index % 2 === 0));
  }
});

function tls(protocol: "tls12" | "tls13") {
  return groupsOf(protocols[protocol].flights).find((group) => group.group === "tls");
}

test("TLS 1.3 saves exactly one handshake round trip over TLS 1.2", () => {
  expect(tls("tls12")).toEqual({ group: "tls", first: 2, last: 5 });
  expect(tls("tls13")).toEqual({ group: "tls", first: 2, last: 3 });
});
