import type { Step } from "@/diagrams/clock";
import type { Steps } from "@/diagrams/useTimeline";

export type Example = "get" | "post" | "revalidate";
export type Part = 0 | 1 | 2;
export type Line = { name: string; value?: string; part: Part; status?: boolean };
export type Side = "request" | "response";

export type ExchangeStep = Step & { side?: Side; part?: Part; sent?: Side };

type Exchange = {
  status: string;
  tone: "sound" | "focus";
  request: readonly Line[];
  response: readonly Line[];
  body: number;
  notes: readonly (readonly [string, string])[];
};

const blank: Line = { name: "", part: 2 };
const host: Line = { name: "Host: ", value: "example.com", part: 1 };
const cookie: Line = { name: "Cookie: ", value: "session=7f3a9c", part: 1 };

export const exchanges: Record<Example, Exchange> = {
  get: {
    status: "200 OK",
    tone: "sound",
    request: [
      { name: "GET /articles/42 HTTP/1.1", part: 0 },
      host,
      { name: "Accept: ", value: "text/html", part: 1 },
      cookie,
      blank,
    ],
    response: [
      { name: "HTTP/1.1 200 OK", part: 0, status: true },
      { name: "Content-Type: ", value: "text/html; charset=utf-8", part: 1 },
      { name: "Content-Length: ", value: "1384", part: 1 },
      { name: "Cache-Control: ", value: "max-age=60", part: 1 },
      { name: "ETag: ", value: '"v7"', part: 1 },
      blank,
      { name: "", value: "<!doctype html>", part: 2 },
      { name: "", value: "<h1>Article 42</h1> …", part: 2 },
    ],
    body: 1384,
    notes: [
      [
        "Request line",
        'Method, path and protocol version. GET means "send me this", and it must not change anything on the server.',
      ],
      [
        "Headers",
        'One "Name: value" per line. Host names the site, since one server can host many. Cookie carries your session.',
      ],
      [
        "End of headers",
        "An empty line ends the headers. A GET has no body, so the request ends here.",
      ],
      ["On the wire", "These lines are the entire request. The server reads them top to bottom."],
      [
        "Status line",
        "200 means it worked. The first digit is the class: 2 success, 3 look elsewhere or use your copy, 4 your mistake, 5 the server's.",
      ],
      [
        "Headers",
        "They describe the body: its type, its length, how long it may be cached, and a version tag (ETag) to ask about later.",
      ],
      [
        "Body",
        "After the blank line come exactly Content-Length bytes of HTML. The browser starts parsing as soon as they arrive.",
      ],
    ],
  },
  post: {
    status: "201 Created",
    tone: "sound",
    request: [
      { name: "POST /articles/42/comments HTTP/1.1", part: 0 },
      host,
      { name: "Content-Type: ", value: "application/json", part: 1 },
      { name: "Content-Length: ", value: "23", part: 1 },
      cookie,
      blank,
      { name: "", value: '{"text":"Nice article"}', part: 2 },
    ],
    response: [
      { name: "HTTP/1.1 201 Created", part: 0, status: true },
      { name: "Location: ", value: "/comments/913", part: 1 },
      { name: "Content-Length: ", value: "0", part: 1 },
      blank,
    ],
    body: 0,
    notes: [
      [
        "Request line",
        "POST sends data and may change things on the server. Sending it twice can create two comments.",
      ],
      [
        "Headers",
        "Content-Type and Content-Length describe the body that follows, so the server knows how to read it and when it ends.",
      ],
      ["Body", "After the blank line, the body: 23 bytes of JSON."],
      ["On the wire", "The request, body included, travels to the server."],
      ["Status line", "201 Created: it worked, and something new now exists."],
      [
        "Headers",
        "Location says where the new comment lives. Content-Length: 0 means nothing follows.",
      ],
      ["No body", "The blank line is the end. The status and headers said everything."],
    ],
  },
  revalidate: {
    status: "304 Not Modified",
    tone: "focus",
    request: [
      { name: "GET /articles/42 HTTP/1.1", part: 0 },
      host,
      { name: "If-None-Match: ", value: '"v7"', part: 1 },
      cookie,
      blank,
    ],
    response: [
      { name: "HTTP/1.1 304 Not Modified", part: 0, status: true },
      { name: "ETag: ", value: '"v7"', part: 1 },
      { name: "Cache-Control: ", value: "max-age=60", part: 1 },
      blank,
    ],
    body: 0,
    notes: [
      [
        "Request line",
        "The same GET as before. The browser has a copy, but its 60 seconds are up.",
      ],
      [
        "Headers",
        'If-None-Match sends back the ETag from last time: only send the page if it has changed since "v7".',
      ],
      ["End of headers", "Blank line, no body."],
      ["On the wire", "The request travels to the server."],
      ["Status line", '304 Not Modified: the page is still "v7".'],
      [
        "Headers",
        "The same ETag and a fresh max-age, so the cached copy is good for another 60 s.",
      ],
      [
        "No body",
        "The 1384 bytes of HTML are not sent again. The browser shows the copy it already has.",
      ],
    ],
  },
};

export const exchangeSteps: Steps<ExchangeStep> = [
  { say: "The browser is about to make a request. Nothing is written yet." },
  {
    say: "The browser writes the request, starting with one line that says what it wants.",
    side: "request",
    part: 0,
  },
  { say: "Then the headers: extra facts about the request.", side: "request", part: 1 },
  { say: "Then a blank line, and the body if there is one.", side: "request", part: 2 },
  { say: "The request is sent.", sent: "request" },
  {
    say: "The response arrives, starting with the status line.",
    side: "response",
    part: 0,
    sent: "response",
  },
  { say: "Then the response headers.", side: "response", part: 1 },
  { say: "Then a blank line, and the body if there is one.", side: "response", part: 2 },
];

export function byteCount(lines: readonly Line[]) {
  return lines.reduce((sum, line) => sum + line.name.length + (line.value?.length ?? 0) + 2, 0);
}

export function responseBytes(example: Example) {
  const { response, body } = exchanges[example];
  return byteCount(response.filter((line) => line.part < 2)) + 2 + body;
}
