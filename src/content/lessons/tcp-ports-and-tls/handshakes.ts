import type { Step } from "@/diagrams/clock";
import type { Steps } from "@/diagrams/useTimeline";

export type Protocol = "http" | "tls12" | "tls13";
export type Group = "tcp" | "tls" | "http";

export type Flight = { toServer: boolean; label: string; group: Group; say: string };

export type HandshakeStep = Step & { at: number; flight?: number };

type Scenario = {
  port: string;
  band: { from: number; plain: boolean };
  flights: readonly Flight[];
};

const tcp: Flight[] = [
  {
    toServer: true,
    label: "SYN",
    group: "tcp",
    say: "The client sends SYN from its own port 52814 to the server port: can we talk?",
  },
  {
    toServer: false,
    label: "SYN-ACK",
    group: "tcp",
    say: "The server answers SYN-ACK: yes, and can you hear me? One round trip gone, nothing useful sent yet.",
  },
];

export const protocols: Record<Protocol, Scenario> = {
  http: {
    port: "port 80",
    band: { from: 2, plain: true },
    flights: [
      ...tcp,
      {
        toServer: true,
        label: "ACK + GET /",
        group: "http",
        say: "The client sends ACK with the request right behind it. No encryption: GET / crosses the network as plain text.",
      },
      {
        toServer: false,
        label: "200 OK",
        group: "http",
        say: "First byte of the response after 2 round trips. Fast, but anyone on the path could read both messages.",
      },
    ],
  },
  tls12: {
    port: "port 443",
    band: { from: 6, plain: false },
    flights: [
      ...tcp,
      {
        toServer: true,
        label: "ACK + ClientHello",
        group: "tls",
        say: "The client acknowledges and starts TLS by listing the ciphers it supports.",
      },
      {
        toServer: false,
        label: "ServerHello, certificate",
        group: "tls",
        say: "The server picks a cipher and sends its certificate. No shared key yet.",
      },
      {
        toServer: true,
        label: "key exchange, Finished",
        group: "tls",
        say: "The client checks the certificate and sends its part of the key exchange.",
      },
      {
        toServer: false,
        label: "Finished",
        group: "tls",
        say: "The server confirms. Only now, after a second handshake round trip, is the connection ready.",
      },
      { toServer: true, label: "GET /", group: "http", say: "The request goes out, encrypted." },
      {
        toServer: false,
        label: "200 OK",
        group: "http",
        say: "First byte after 4 round trips. Two of them were TLS, which is the round trip TLS 1.3 removed.",
      },
    ],
  },
  tls13: {
    port: "port 443",
    band: { from: 4, plain: false },
    flights: [
      ...tcp,
      {
        toServer: true,
        label: "ACK + ClientHello + key share",
        group: "tls",
        say: "The client acknowledges and starts TLS. It guesses the cipher and sends its half of the key in the same message.",
      },
      {
        toServer: false,
        label: "ServerHello, certificate, Finished",
        group: "tls",
        say: "The server sends its half of the key and its certificate. Both sides can now compute the same secret.",
      },
      {
        toServer: true,
        label: "Finished + GET /",
        group: "http",
        say: "The client checks the certificate and sends the request in the same flight, already encrypted.",
      },
      {
        toServer: false,
        label: "200 OK",
        group: "http",
        say: "First byte after 3 round trips: one for TCP, one for TLS, one for the request.",
      },
    ],
  },
};

export function handshakeSteps(protocol: Protocol): Steps<HandshakeStep> {
  const { flights } = protocols[protocol];
  return [
    { say: "Nothing sent yet. The client already knows the server's IP address from DNS.", at: 0 },
    ...flights.map((flight, index) => ({ say: flight.say, at: index + 1, flight: index })),
  ];
}

export function groupsOf(flights: readonly Flight[]) {
  const groups: { group: Group; first: number; last: number }[] = [];
  flights.forEach((flight, index) => {
    const open = groups.at(-1);
    if (open?.group === flight.group) {
      open.last = index;
    } else {
      groups.push({ group: flight.group, first: index, last: index });
    }
  });
  return groups;
}
