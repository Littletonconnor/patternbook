import type { Step } from "@/diagrams/clock";
import type { Steps } from "@/diagrams/useTimeline";

export type Cache = "browser" | "os" | "resolver";
export type Server = Cache | "root" | "tld" | "auth";
export type Caches = Record<Cache, number>;

export type LookupStep = Step & {
  hop?: readonly [Server, Server];
  label?: string;
  lit?: Server;
  hit?: Server;
  fill?: Partial<Caches>;
  ms: number;
  net: number;
};

export const ADDRESS = "93.184.215.14";
export const BROWSER_TTL = 60;
export const RECORD_TTL = 300;
export const empty: Caches = { browser: 0, os: 0, resolver: 0 };

const ask = "example.com?";

function browserHit(left: number): Steps<LookupStep> {
  return [
    {
      say: `An app asks for example.com. The browser cache has it, ${left} s left. Nothing leaves the browser.`,
      lit: "browser",
      hit: "browser",
      ms: 0,
      net: 0,
    },
  ];
}

function osHit(base: Caches, at: number): LookupStep[] {
  const left = Math.round(base.os - at);
  return [
    {
      say: `The browser asks the operating system. Hit: the OS has it, ${left} s left.`,
      hop: ["browser", "os"],
      label: ask,
      hit: "os",
      ms: 1,
      net: 0,
    },
    {
      say: "The browser keeps a copy too, for at most 60 s. No network used.",
      hop: ["os", "browser"],
      label: ADDRESS,
      fill: { browser: Math.min(at + BROWSER_TTL, base.os) },
      ms: 1,
      net: 0,
    },
  ];
}

function resolverHit(base: Caches, at: number): LookupStep[] {
  const left = Math.round(base.resolver - at);
  const browser = Math.min(at + BROWSER_TTL, base.resolver);
  return [
    {
      say: `The OS sends the question across the network to the resolver. Hit: it has it, ${left} s left.`,
      hop: ["os", "resolver"],
      label: ask,
      hit: "resolver",
      ms: 11,
      net: 1,
    },
    {
      say: "The resolver answers. The OS caches it for the time the resolver had left.",
      hop: ["resolver", "os"],
      label: ADDRESS,
      fill: { os: base.resolver },
      ms: 21,
      net: 1,
    },
    {
      say: "The browser keeps a copy for at most 60 s. One network question, 21 ms.",
      hop: ["os", "browser"],
      label: ADDRESS,
      fill: { browser },
      ms: 22,
      net: 1,
    },
  ];
}

const walk: LookupStep[] = [
  {
    say: "The OS sends the question across the network to the resolver. Its cache is empty as well.",
    hop: ["os", "resolver"],
    label: ask,
    ms: 11,
    net: 1,
  },
  {
    say: "The resolver starts at the top and asks a root server who runs .com.",
    hop: ["resolver", "root"],
    label: ".com?",
    ms: 26,
    net: 2,
  },
  {
    say: "The root server does not know example.com. It knows who runs .com, and says so.",
    hop: ["root", "resolver"],
    label: "try the .com servers",
    ms: 41,
    net: 2,
  },
  {
    say: "The resolver asks a .com server about example.com.",
    hop: ["resolver", "tld"],
    label: ask,
    ms: 56,
    net: 3,
  },
  {
    say: "The .com server points at the nameserver that example.com picked.",
    hop: ["tld", "resolver"],
    label: "try ns1.example.com",
    ms: 71,
    net: 3,
  },
  {
    say: "The resolver asks that nameserver. It is the authority for example.com.",
    hop: ["resolver", "auth"],
    label: ask,
    ms: 86,
    net: 4,
  },
];

function fullWalk(at: number): LookupStep[] {
  const expires = at + RECORD_TTL;
  return [
    ...walk,
    {
      say: "The answer, with a TTL of 300 s. The resolver caches it for that long.",
      hop: ["auth", "resolver"],
      label: `${ADDRESS} · TTL 300`,
      fill: { resolver: expires },
      ms: 101,
      net: 4,
    },
    {
      say: "The resolver passes it back. The OS caches it for the same 300 s.",
      hop: ["resolver", "os"],
      label: ADDRESS,
      fill: { os: expires },
      ms: 111,
      net: 4,
    },
    {
      say: "The browser caches it for at most 60 s. Four network questions, 112 ms.",
      hop: ["os", "browser"],
      label: ADDRESS,
      fill: { browser: at + BROWSER_TTL },
      ms: 112,
      net: 4,
    },
  ];
}

export function lookupSteps(base: Caches, at: number): Steps<LookupStep> {
  if (base.browser > at) {
    return browserHit(Math.round(base.browser - at));
  }
  const first: LookupStep = {
    say: "An app asks for example.com. The browser checks its own cache first. Nothing there.",
    lit: "browser",
    ms: 0,
    net: 0,
  };
  if (base.os > at) {
    return [first, ...osHit(base, at)];
  }
  const toOs: LookupStep = {
    say: "The browser asks the operating system, which keeps its own cache. Empty too.",
    hop: ["browser", "os"],
    label: ask,
    ms: 1,
    net: 0,
  };
  const rest = base.resolver > at ? resolverHit(base, at) : fullWalk(at);
  return [first, toOs, ...rest];
}

export function cachesAt(base: Caches, steps: readonly LookupStep[], index: number): Caches {
  const caches = { ...base };
  for (const step of steps.slice(0, index + 1)) {
    Object.assign(caches, step.fill);
  }
  return caches;
}
