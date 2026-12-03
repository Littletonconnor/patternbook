import * as stylex from "@stylexjs/stylex";

import { text } from "@/diagrams/roles";
import { colors } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import { flightY, FLIGHT } from "./Flights";
import type { Lanes } from "./Flights";
import { groupsOf } from "./handshakes";
import type { Flight, Group } from "./handshakes";

const styles = stylex.create({
  bracket: { fill: "none", stroke: colors.lineStrong, strokeWidth: 1.5 },
});

const names: Record<Group, string> = {
  tcp: "TCP handshake",
  tls: "TLS handshake",
  http: "Request and response",
};

const shortNames: Record<Group, string> = { tcp: "TCP", tls: "TLS", http: "HTTP" };

function detail(trips: number, ms: number, short: boolean) {
  if (short) {
    return `${ms} ms`;
  }
  return `${trips} round trip${trips > 1 ? "s" : ""} · ${ms} ms`;
}

type BracketsProps = { lanes: Lanes; flights: readonly Flight[]; reached: number; rtt: number };

export function Brackets({ lanes, flights, reached, rtt }: BracketsProps) {
  const { bracket, short } = lanes;
  return groupsOf(flights).map(({ group, first, last }) => {
    const top = flightY(first) + 2;
    const height = (last - first + 1) * FLIGHT - 4;
    const trips = (last - first + 1) / 2;
    const tone = reached >= first ? "ink" : "muted";
    return (
      <g key={group}>
        <path d={`M ${bracket} ${top} h 8 v ${height} h -8`} {...stylex.props(styles.bracket)} />
        <text x={bracket + 20} y={top + height / 2 - 2} {...stylex.props(type.control, text[tone])}>
          {(short ? shortNames : names)[group]}
        </text>
        <text x={bracket + 20} y={top + height / 2 + 14} {...stylex.props(type.tag, text[tone])}>
          {detail(trips, trips * rtt, short)}
        </text>
      </g>
    );
  });
}
