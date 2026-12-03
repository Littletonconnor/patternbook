import * as stylex from "@stylexjs/stylex";

import { text } from "@/diagrams/roles";
import { colors } from "@/tokens/tokens.stylex";
import { type } from "@/tokens/typography";

import { flightY, FLIGHT } from "./Flights";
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

type BracketsProps = { flights: readonly Flight[]; reached: number; rtt: number };

export function Brackets({ flights, reached, rtt }: BracketsProps) {
  return groupsOf(flights).map(({ group, first, last }) => {
    const top = flightY(first) + 2;
    const height = (last - first + 1) * FLIGHT - 4;
    const trips = (last - first + 1) / 2;
    const tone = reached >= first ? "ink" : "muted";
    return (
      <g key={group}>
        <path d={`M 624 ${top} h 8 v ${height} h -8`} {...stylex.props(styles.bracket)} />
        <text x={644} y={top + height / 2 - 2} {...stylex.props(type.control, text[tone])}>
          {names[group]}
        </text>
        <text x={644} y={top + height / 2 + 14} {...stylex.props(type.tag, text[tone])}>
          {`${trips} round trip${trips > 1 ? "s" : ""} · ${trips * rtt} ms`}
        </text>
      </g>
    );
  });
}
