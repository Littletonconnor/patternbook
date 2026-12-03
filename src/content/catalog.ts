import type { Lesson, Topic, TopicEntry } from "./types";

const entries = [
  {
    slug: "how-the-web-works",
    title: "How the web works",
    description: "What happens between a URL and a page.",
    lessons: [
      {
        number: 1,
        slug: "what-happens-when-you-type-a-url",
        title: "What happens when you type a URL",
        hook: "Each step between pressing Enter and the first pixels: DNS, TCP, TLS, HTTP and rendering.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 2,
        slug: "dns",
        title: "DNS",
        hook: "How a name becomes an IP address, and the caches that answer before any DNS server does.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 3,
        slug: "tcp-ports-and-tls",
        title: "TCP, ports and TLS",
        hook: "How a connection is opened and secured, and the round trips that costs before the first byte.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 4,
        slug: "http-requests-and-responses",
        title: "HTTP requests and responses",
        hook: "The text of a request and a response: method, path, status code, headers and body.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 5,
        slug: "how-the-browser-renders-a-page",
        title: "How the browser renders a page",
        hook: "How the browser turns HTML into pixels, and which resources stop it from painting.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 6,
        slug: "the-event-loop",
        title: "The event loop",
        hook: "How JavaScript runs tasks and microtasks, and why setTimeout(fn, 0) runs later than expected.",
        level: "foundations",
        status: "planned",
      },
    ],
  },
  {
    slug: "the-terminal-and-linux",
    title: "The terminal and Linux",
    description: "What your terminal is actually doing.",
    lessons: [
      {
        number: 7,
        slug: "what-the-shell-actually-does",
        title: "What the shell actually does",
        hook: "How the shell turns a line you type into a running program.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 8,
        slug: "processes-fork-and-exec",
        title: "Processes, fork and exec",
        hook: "How fork copies a process and exec replaces the program it runs.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 9,
        slug: "file-descriptors-and-pipes",
        title: "File descriptors and pipes",
        hook: "File descriptors, and how a pipe connects one program's output to another's input.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 10,
        slug: "permissions",
        title: "Permissions",
        hook: "Owners, groups and the rwx bits, and how Linux decides who can read, write or run a file.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 11,
        slug: "signals",
        title: "Signals",
        hook: "What Ctrl+C sends, which process receives it and how a program can handle it.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 12,
        slug: "environment-variables-and-config",
        title: "Environment variables and config",
        hook: "How environment variables reach a process, and why config that works locally breaks elsewhere.",
        level: "foundations",
        status: "planned",
      },
    ],
  },
  {
    slug: "git",
    title: "Git",
    description: "Version control without the fear.",
    lessons: [
      {
        number: 13,
        slug: "git-is-a-graph-of-snapshots",
        title: "Git is a graph of snapshots",
        hook: "Commits are snapshots, and branches and HEAD are pointers to them.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 14,
        slug: "merge-rebase-and-conflicts",
        title: "Merge, rebase and conflicts",
        hook: "How merge and rebase combine two histories, and how to resolve a conflict.",
        level: "foundations",
        status: "planned",
      },
    ],
  },
  {
    slug: "frontend-and-ui",
    title: "Frontend and UI",
    description: "Interfaces that work for everyone, on every screen, and feel forgiving.",
    lessons: [
      {
        number: 15,
        slug: "responsive-layout",
        title: "Responsive layout",
        hook: "Layouts that work at every screen width, using flexible units, wrapping and media queries.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 16,
        slug: "accessibility-basics",
        title: "Accessibility basics",
        hook: "Semantic HTML, labels, contrast and keyboard access: the basics that cover most problems.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 17,
        slug: "focus-management-and-keyboard-navigation",
        title: "Focus management and keyboard navigation",
        hook: "Keyboard navigation, and where focus should go when a dialog, menu or page changes.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 18,
        slug: "where-state-should-live",
        title: "Where state should live",
        hook: "Choosing between local state, lifted state, a global store, the URL and the server.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 19,
        slug: "forms-and-validation-timing",
        title: "Forms and validation timing",
        hook: "When to validate a field, and when to show the error.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 20,
        slug: "loading-empty-and-error-states",
        title: "Loading, empty and error states",
        hook: "What to show while data loads, when there is none, and when the request fails.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 21,
        slug: "undo-instead-of-confirm-dialogs",
        title: "Undo instead of confirm dialogs",
        hook: 'Why an undo action usually works better than an "Are you sure?" dialog.',
        level: "core",
        status: "planned",
      },
    ],
  },
  {
    slug: "data-on-the-client",
    title: "Data on the client",
    description: "Fetching, caching and showing server data without glitches.",
    lessons: [
      {
        number: 22,
        slug: "caching-and-stale-while-revalidate",
        title: "Caching and stale-while-revalidate",
        hook: "Showing cached data straight away, then fetching fresh data in the background.",
        level: "core",
        status: "planned",
      },
      {
        number: 23,
        slug: "request-deduplication",
        title: "Request deduplication",
        hook: "Sending one request when several components ask for the same data at once.",
        level: "core",
        status: "planned",
      },
      {
        number: 24,
        slug: "race-conditions-and-cancellation",
        title: "Race conditions and cancellation",
        hook: "How a slow response can overwrite a newer one, and how cancelling requests prevents it.",
        level: "core",
        status: "planned",
      },
      {
        number: 25,
        slug: "debounce-vs-throttle",
        title: "Debounce vs throttle",
        hook: "Two ways to handle a burst of events: wait for a pause, or run at a fixed rate.",
        level: "core",
        status: "planned",
        starter: true,
      },
      {
        number: 26,
        slug: "search-as-you-type",
        title: "Search as you type",
        hook: "Combining debounce, cancellation and caching in one search box.",
        level: "core",
        status: "planned",
      },
      {
        number: 27,
        slug: "optimistic-updates-and-rollback",
        title: "Optimistic updates and rollback",
        hook: "Updating the UI before the server confirms, and rolling back when the request fails.",
        level: "core",
        status: "planned",
        starter: true,
      },
      {
        number: 28,
        slug: "infinite-scroll-and-virtualization",
        title: "Infinite scroll and virtualization",
        hook: "Loading more rows as the user scrolls, and rendering only the rows on screen.",
        level: "advanced",
        status: "planned",
        starter: true,
      },
      {
        number: 29,
        slug: "prefetching",
        title: "Prefetching",
        hook: "Loading data or code for the next page before the user navigates to it.",
        level: "advanced",
        status: "planned",
      },
    ],
  },
  {
    slug: "apis",
    title: "APIs",
    description: "The contract between frontend and backend.",
    lessons: [
      {
        number: 30,
        slug: "rest-api-design",
        title: "REST API design",
        hook: "Resources, HTTP methods and status codes, used consistently.",
        level: "core",
        status: "planned",
      },
      {
        number: 31,
        slug: "never-trust-the-client",
        title: "Never trust the client",
        hook: "Validating every input on the server, because the client can send anything.",
        level: "core",
        status: "planned",
      },
      {
        number: 32,
        slug: "stateless-servers",
        title: "Stateless servers",
        hook: "Keeping session state out of the server process, and what that makes possible.",
        level: "core",
        status: "planned",
      },
      {
        number: 33,
        slug: "offset-vs-cursor-pagination",
        title: "Offset vs cursor pagination",
        hook: "Why offset pagination can skip or repeat rows when data changes, and how cursors fix it.",
        level: "core",
        status: "planned",
        starter: true,
      },
      {
        number: 34,
        slug: "rest-vs-graphql-vs-rpc",
        title: "REST vs GraphQL vs RPC",
        hook: "Three ways to shape an API, and the trade-offs of each.",
        level: "core",
        status: "planned",
      },
      {
        number: 35,
        slug: "versioning-and-breaking-changes",
        title: "Versioning and breaking changes",
        hook: "Changing an API without breaking the clients that already use it.",
        level: "advanced",
        status: "planned",
      },
    ],
  },
  {
    slug: "databases",
    title: "Databases",
    description: "Storing data so it stays correct and fast.",
    lessons: [
      {
        number: 36,
        slug: "tables-keys-and-joins",
        title: "Tables, keys and joins",
        hook: "Modelling data so each fact is stored once, and joining it back together.",
        level: "core",
        status: "planned",
      },
      {
        number: 37,
        slug: "database-indexes",
        title: "Database indexes",
        hook: "How an index lets a query skip most of a table, and what it costs on writes.",
        level: "core",
        status: "planned",
      },
      {
        number: 38,
        slug: "n-1-queries",
        title: "N+1 queries",
        hook: "How a loop can send one query per row, and how to fetch the same data in one or two.",
        level: "core",
        status: "planned",
      },
      {
        number: 39,
        slug: "transactions-and-isolation",
        title: "Transactions and isolation",
        hook: "All-or-nothing changes, and what other queries see while a transaction runs.",
        level: "core",
        status: "planned",
      },
      {
        number: 40,
        slug: "sql-vs-nosql",
        title: "SQL vs NoSQL",
        hook: "What relational databases guarantee, and what you give up without them.",
        level: "core",
        status: "planned",
      },
      {
        number: 41,
        slug: "locking-and-concurrent-writes",
        title: "Locking and concurrent writes",
        hook: "What happens when two writes hit the same row at once, and how locks prevent lost updates.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 42,
        slug: "connection-pooling",
        title: "Connection pooling",
        hook: "Why database connections are expensive, and how a pool shares a few between many requests.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 43,
        slug: "schema-migrations-without-downtime",
        title: "Schema migrations without downtime",
        hook: "Changing a schema in steps so the running app keeps working during the deploy.",
        level: "advanced",
        status: "planned",
      },
    ],
  },
  {
    slug: "tricky-data",
    title: "Tricky data",
    description: "Everyday values that are harder than they look.",
    lessons: [
      {
        number: 44,
        slug: "dates-times-and-time-zones",
        title: "Dates, times and time zones",
        hook: "Storing UTC, showing local time and handling daylight saving changes.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 45,
        slug: "floating-point-and-money",
        title: "Floating point and money",
        hook: "Why 0.1 + 0.2 isn't 0.3, and how to store money as whole cents.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 46,
        slug: "text-encoding-and-unicode",
        title: "Text encoding and Unicode",
        hook: "Code points and UTF-8 bytes, and why text turns into ðŸ˜€ when the encoding is wrong.",
        level: "foundations",
        status: "planned",
      },
      {
        number: 47,
        slug: "how-qr-codes-work",
        title: "How QR codes work",
        hook: "How a string becomes a grid of black and white squares, and how Reed-Solomon error correction lets a scanner read it with part of the code missing.",
        level: "core",
        status: "planned",
      },
    ],
  },
  {
    slug: "auth-and-security",
    title: "Auth and security",
    description: "Who someone is, what they can do, and keeping attackers out.",
    lessons: [
      {
        number: 48,
        slug: "storing-passwords",
        title: "Storing passwords",
        hook: "Hashing and salting passwords so a leaked database doesn't leak them.",
        level: "core",
        status: "planned",
      },
      {
        number: 49,
        slug: "cookies-vs-tokens",
        title: "Cookies vs tokens",
        hook: "Where to keep a session, and which attacks can read it from each place.",
        level: "core",
        status: "planned",
      },
      {
        number: 50,
        slug: "authentication-vs-authorization",
        title: "Authentication vs authorization",
        hook: "Checking who someone is, then what they can access, and the bug when the second check is missing.",
        level: "core",
        status: "planned",
      },
      {
        number: 51,
        slug: "cors",
        title: "CORS",
        hook: "Why the browser blocks some cross-origin requests, and the headers that allow them.",
        level: "core",
        status: "planned",
      },
      {
        number: 52,
        slug: "cross-site-scripting-xss",
        title: "Cross-site scripting (XSS)",
        hook: "How user input ends up running as script in another user's browser, and how escaping stops it.",
        level: "core",
        status: "planned",
      },
      {
        number: 53,
        slug: "cross-site-request-forgery-csrf",
        title: "Cross-site request forgery (CSRF)",
        hook: "How another site can send a request with your user's cookies, and how to reject it.",
        level: "core",
        status: "planned",
      },
      {
        number: 54,
        slug: "sql-injection",
        title: "SQL injection",
        hook: "How input pasted into a query changes what the query does, and why parameters prevent it.",
        level: "core",
        status: "planned",
      },
      {
        number: 55,
        slug: "keeping-secrets-secret",
        title: "Keeping secrets secret",
        hook: "Keeping API keys out of git, logs and the browser bundle.",
        level: "core",
        status: "planned",
      },
      {
        number: 56,
        slug: "oauth-and-sign-in-with-google",
        title: 'OAuth and "Sign in with Google"',
        hook: 'How "Sign in with Google" lets an app confirm who you are without seeing your password.',
        level: "core",
        status: "planned",
      },
    ],
  },
  {
    slug: "performance",
    title: "Performance",
    description: "Making pages load fast and stay fast.",
    lessons: [
      {
        number: 57,
        slug: "rendering-strategies",
        title: "Rendering strategies",
        hook: "Client, server and static rendering, and what hydration costs.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 58,
        slug: "http-caching-headers",
        title: "HTTP caching headers",
        hook: "Cache-Control and ETags, and which caches may store a response.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 59,
        slug: "cdns",
        title: "CDNs",
        hook: "Serving files from servers close to your users.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 60,
        slug: "measuring-performance",
        title: "Measuring performance",
        hook: "Core Web Vitals, lab and field data, and why a developer laptop is not a typical device.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 61,
        slug: "bundle-size-and-code-splitting",
        title: "Bundle size and code splitting",
        hook: "Splitting JavaScript so each page loads only the code it needs.",
        level: "advanced",
        status: "planned",
      },
    ],
  },
  {
    slug: "reliability-and-scale",
    title: "Reliability and scale",
    description: "Staying correct when networks fail and traffic grows.",
    lessons: [
      {
        number: 62,
        slug: "timeouts",
        title: "Timeouts",
        hook: "Why every network call needs a timeout, and what a missing one does to a server.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 63,
        slug: "retries-with-backoff-and-jitter",
        title: "Retries with backoff and jitter",
        hook: "Retrying with growing, randomized delays so retries don't overload the server.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 64,
        slug: "idempotency-keys",
        title: "Idempotency keys",
        hook: "Making a request that is sent twice take effect once, such as charging a card.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 65,
        slug: "rate-limiting",
        title: "Rate limiting",
        hook: "Token buckets and sliding windows for capping how many requests a client can make.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 66,
        slug: "server-side-caching-and-invalidation",
        title: "Server-side caching and invalidation",
        hook: "Caching database results in Redis, and invalidating them when the data changes.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 67,
        slug: "queues-and-background-jobs",
        title: "Queues and background jobs",
        hook: "Moving slow work to a background job so the request can return right away.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 68,
        slug: "webhooks-and-signatures",
        title: "Webhooks and signatures",
        hook: "Receiving events from another service, and verifying their signatures.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 69,
        slug: "load-balancing-and-horizontal-scaling",
        title: "Load balancing and horizontal scaling",
        hook: "Spreading traffic across several servers, and what changes when there is more than one.",
        level: "advanced",
        status: "planned",
      },
    ],
  },
  {
    slug: "real-time",
    title: "Real-time",
    description: "Keeping many clients in sync.",
    lessons: [
      {
        number: 70,
        slug: "polling-vs-sse-vs-websockets",
        title: "Polling vs SSE vs WebSockets",
        hook: "Polling, long polling, server-sent events and WebSockets for getting updates from a server.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 71,
        slug: "conflict-resolution",
        title: "Conflict resolution",
        hook: "Two edits to the same record: last write wins, and the alternatives.",
        level: "advanced",
        status: "planned",
      },
    ],
  },
  {
    slug: "testing",
    title: "Testing",
    description: "Tests that catch real bugs and don't cry wolf.",
    lessons: [
      {
        number: 72,
        slug: "testing-unit-integration-and-end-to-end",
        title: "Testing: unit, integration and end-to-end",
        hook: "What unit, integration and end-to-end tests each catch, and how many of each to write.",
        level: "core",
        status: "planned",
      },
      {
        number: 73,
        slug: "mocks-and-flaky-tests",
        title: "Mocks and flaky tests",
        hook: "How mocks can hide real bugs, and the usual causes of tests that fail at random.",
        level: "core",
        status: "planned",
      },
    ],
  },
  {
    slug: "docker",
    title: "Docker",
    description: "Containers without the magic.",
    lessons: [
      {
        number: 74,
        slug: "a-container-is-just-a-process",
        title: "A container is just a process",
        hook: "How namespaces and cgroups make an ordinary process look like its own machine.",
        level: "core",
        status: "planned",
        starter: true,
      },
      {
        number: 75,
        slug: "image-layers-and-the-build-cache",
        title: "Image layers and the build cache",
        hook: "How image layers are cached, and why changing one line rebuilds every layer after it.",
        level: "core",
        status: "planned",
      },
      {
        number: 76,
        slug: "container-networking-and-volumes",
        title: "Container networking and volumes",
        hook: "Where -p 3000:3000 sends traffic, and where data goes when a container is removed.",
        level: "core",
        status: "planned",
      },
    ],
  },
  {
    slug: "shipping-and-operations",
    title: "Shipping and operations",
    description: "Getting code to production and knowing what it's doing there.",
    lessons: [
      {
        number: 77,
        slug: "ci-cd-pipelines",
        title: "CI/CD pipelines",
        hook: "Testing every push and deploying every merge automatically.",
        level: "core",
        status: "planned",
      },
      {
        number: 78,
        slug: "zero-downtime-deploys-and-rollbacks",
        title: "Zero-downtime deploys and rollbacks",
        hook: "Deploying without dropping requests, and rolling back quickly when a release is bad.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 79,
        slug: "feature-flags",
        title: "Feature flags",
        hook: "Merging code switched off, then turning it on separately from the deploy.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 80,
        slug: "logs-metrics-and-traces",
        title: "Logs, metrics and traces",
        hook: "Logs, metrics and traces, and what each one tells you about a running system.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 81,
        slug: "debugging-a-production-incident",
        title: "Debugging a production incident",
        hook: "Working through a production incident, from the first alert to the postmortem.",
        level: "advanced",
        status: "planned",
      },
    ],
  },
  {
    slug: "interactive-explainers",
    title: "Interactive explainers",
    description: "How the diagrams on this site are built.",
    lessons: [
      {
        number: 82,
        slug: "building-interactive-svg-explainers",
        title: "Building interactive SVG explainers",
        hook: "The techniques behind the diagrams on this site.",
        level: "core",
        status: "planned",
      },
      {
        number: 83,
        slug: "animating-svg-paths",
        title: "Animating SVG paths",
        hook: "Animating SVG strokes so lines appear to draw themselves.",
        level: "advanced",
        status: "planned",
      },
      {
        number: 84,
        slug: "scroll-driven-diagrams",
        title: "Scroll-driven diagrams",
        hook: "Diagrams that advance as the reader scrolls.",
        level: "advanced",
        status: "planned",
      },
    ],
  },
  {
    slug: "ai",
    title: "AI",
    description: "Context, tools and memory in coding agents, and repos built for them.",
    lessons: [
      {
        number: 85,
        slug: "context-engineering",
        title: "Context engineering",
        hook: "A model only sees its context window. How to choose what goes in it and what stays out.",
        level: "core",
        status: "planned",
      },
      {
        number: 86,
        slug: "tool-use-and-mcp",
        title: "Tool use and MCP",
        hook: "How a model calls a function, and how MCP lets any app offer tools to it.",
        level: "core",
        status: "planned",
      },
      {
        number: 87,
        slug: "agent-memory",
        title: "Memory",
        hook: "Each request starts with an empty context. Ways to keep facts across sessions.",
        level: "core",
        status: "planned",
      },
      {
        number: 88,
        slug: "agent-first-repositories",
        title: "Agent-first repositories",
        hook: "Architecture rules, types, lint, tests and prose, ranked by how reliably each catches an agent's mistakes.",
        level: "advanced",
        status: "planned",
      },
    ],
  },
] as const satisfies readonly [TopicEntry, ...TopicEntry[]];

export type TopicSlug = (typeof entries)[number]["slug"];

export type LessonSlug = (typeof entries)[number]["lessons"][number]["slug"];

export const topics: readonly [Topic, ...Topic[]] = entries;

export const lessons: readonly Lesson[] = topics.flatMap((topic) => topic.lessons);

export const firstLesson = topics[0].lessons[0];

const lessonSlugs: ReadonlySet<string> = new Set(lessons.map((lesson) => lesson.slug));

export function isLessonSlug(slug: string): slug is LessonSlug {
  return lessonSlugs.has(slug);
}

export function lessonSlugFromPath(pathname: string) {
  const slug = /^\/lessons\/([^/]+)/.exec(pathname)?.[1];
  return slug !== undefined && isLessonSlug(slug) ? slug : undefined;
}

export function lessonBySlug(slug: LessonSlug) {
  const lesson = lessons.find((l) => l.slug === slug);
  if (!lesson) {
    throw new Error(`Lesson ${slug} is in the slug union but not in the catalog.`);
  }
  return lesson;
}

export function topicBySlug(slug: TopicSlug) {
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) {
    throw new Error(`Topic ${slug} is in the slug union but not in the catalog.`);
  }
  return topic;
}

export function topicOf(lesson: Pick<Lesson, "slug">) {
  const topic = topics.find((t) => t.lessons.some((l) => l.slug === lesson.slug));
  if (!topic) {
    throw new Error(`Lesson ${lesson.slug} has no topic.`);
  }
  return topic;
}

export function neighbours(lesson: Pick<Lesson, "slug">) {
  const i = lessons.findIndex((l) => l.slug === lesson.slug);
  return {
    previous: i > 0 ? lessons[i - 1] : undefined,
    next: i >= 0 && i < lessons.length - 1 ? lessons[i + 1] : undefined,
  };
}

export const starterLessons = lessons.filter((lesson) => lesson.starter);
