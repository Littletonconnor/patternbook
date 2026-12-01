# RFC 0006: Runtime verification

## Summary

Runtime verification checks a program by running it and watching what it does. Types, lint and tests check the code. None of them load the real application, in a real browser, with real styles, real data and every page together. A change can type-check, pass lint and pass every test, and still throw on load, fail to hydrate, request a file that does not exist, scroll sideways on a phone, or show white text on a white background in dark mode. Coding agents are especially exposed to this gap, because they write code without seeing it run. Agents have been observed declaring features finished that did not work end to end, and giving them a browser fixed most of it [[1]](#sources).

This RFC sets out how to close that gap, in order of how deterministic each part is. First, make the application easy for an agent to start, and make it report its own errors as text. Second, load every route on every change, in each viewport and colour scheme, and fail on any uncaught error, console error or warning, failed request, accessibility violation or sideways scrolling. Third, hold performance to budgets. Fourth, compare the appearance of shared components against reviewed baselines. Fifth, have the agent drive the parts its change touched and keep screenshots as evidence. Last, keep watching after release, because some failures only appear with real users.

## What runtime verification is

In the research literature, runtime verification is "checking whether a run of a system under scrutiny satisfies or violates a given correctness property" [[7]](#sources). Two parts of that definition matter here.

- **It watches a run, not the code.** It sees what the program actually did on one execution, including everything the code depends on: the framework, the browser, the build output, the data and the network.
- **It checks general properties, not chosen examples.** A test states that a given input gives a given output. A runtime property states something that must hold on every run: no uncaught errors, no failed requests, no accessibility violations. The same property can be checked on every page without writing anything new for each one. The literature calls this a form of passive testing, and when the monitor stays in deployed software, "testing forever" [[7]](#sources).

Runtime verification sits above tests in the order of checks because it is less deterministic. It needs a built application, a browser and sometimes a network. It runs in seconds or minutes rather than milliseconds, and when it fails it points at a page rather than a line. Large tests of this kind are also the flakiest: at Google, 14% of large tests showed flaky results in a week, against 0.5% of small tests [[9]](#sources). So runtime verification covers only what the layers below cannot see, and every check in it is built to give the same answer on the same code.

The checks below run at different times:

- **While the agent edits**, the running development server reports errors as text the agent can read.
- **Before a change is merged**, a sweep loads every route and checks the properties above, performance budgets are asserted, and visual baselines are compared.
- **Before the agent says it is done**, it drives the changed parts of the application itself and keeps the evidence.
- **After release**, monitoring checks the same properties on real users' runs.

## Problem

### Work declared done without running it

An agent stops when the work looks done. Without a check that runs the application, "looks done" means the code compiles and the tests it wrote pass. In a long-running agent study, agents tended to mark features complete without testing them properly. They tested with unit tests or requests against a development server, and did not notice that the feature did not work end to end. Once they were told to use browser automation and test as a user would, they mostly verified features correctly [[1]](#sources). Guidance for coding agents makes the same point: the agent can close the loop itself only if it has something to run that comes back pass or fail, and its claim of success should come with evidence, such as the command it ran and its output, or a screenshot [[22]](#sources).

### Agents cannot see what they built

Coding agents "can generate a complex web app, but they cannot observe its behavior or inspect its output in a live browser" [[10]](#sources). On a benchmark of real issues from visual JavaScript libraries, the best systems from the text-only benchmark struggled, resolving at most 12% of tasks, largely because of visual problem solving [[3]](#sources). Rendering the result and looking at it measurably helps. A repair method that renders each candidate fix and checks whether it visually resolves the issue fixed 21 more issues on that benchmark than the same workflow without it [[4]](#sources). Feeding a vision model's critique of the rendered page back into generation improved front-end results by up to 17.8% over three rounds [[5]](#sources).

### Failures that exist only at runtime

Some failures cannot be seen without running the application:

- **Hydration mismatches.** A server-rendered page is made interactive in the browser by rendering it again and attaching to the existing HTML. If the two renders differ, the page is wrong. Common causes include reading the time, checking `typeof window`, reading browser-only APIs such as `localStorage` during render, and invalid nesting such as a `<div>` inside a `<p>` [[16]](#sources). React's guidance is to "treat mismatches as bugs and fix them", because in the worst case event handlers attach to the wrong elements [[16]](#sources). Every one of these compiles and passes lint.
- **Errors in browser-only code.** Code that runs only in the browser, such as effects, event handlers and third-party scripts, never runs during a build or a server render.
- **Broken references.** A missing image, font, stylesheet or API route is a 404 in the browser and nothing at all in the build.
- **Layout and appearance.** Content wider than a phone screen, text that disappears in dark mode, and elements that overlap are only visible when a browser computes the layout with the real styles.

### Checking one page in one state

An application is many pages, each in several states: phone and desktop width, light and dark colour scheme, reduced motion. A person checking a change usually opens the page they changed, at their own screen size, in their own theme. An agent with a browser does the same. A change to a shared component, a token or a layout affects every page that uses it, in every state, and most of those are never looked at.

### Accessibility judged by eye

Most accessibility failures are invisible to a sighted user with a mouse: missing labels, wrong heading order, low contrast, controls that a keyboard cannot reach. Automated rules catch a large share of them. In one vendor study of over 2,000 audits, automated rules found 57% of issues by volume [[15]](#sources). They do not catch everything, and "many accessibility problems can only be discovered through manual testing" [[14]](#sources). But issues no check looks for are found only when a user reports them.

### Performance measured once, in the lab

A single performance measurement on a developer's machine says little. Lab measurements vary between runs, so tools take the median of several runs [[18]](#sources). Lab and field data also "measure very different things": a lab run uses one device, one network and a cold cache, while real users bring all of them [[19]](#sources). Performance regressions are introduced one change at a time and are noticed, if at all, long after the change that caused them.

### Production as the first real run

Every check before release runs on a controlled machine with controlled data. Real users bring other browsers, extensions, network conditions and data. Some defects will reach production whatever is checked beforehand, and most incidents are triggered by a change being pushed [[21]](#sources). Without monitoring, the first report of a runtime failure comes from a user, if it comes at all.

## Goals

1. **The application is one command away.** An agent can start the application, find its address, and read its runtime errors and logs as text, without a person.
2. **Every route is loaded before every merge.** Each route loads in each configured viewport and colour scheme with no uncaught errors, no console errors or warnings, no failed requests, no accessibility violations at WCAG A and AA, and no sideways scrolling. Any one of these fails the change.
3. **No route is missed.** The list of routes the sweep loads comes from the same source as the application's routes. A route that the sweep does not load fails a check.
4. **Performance does not regress silently.** Each route has budgets for script size and lab timings, asserted on the median of several runs.
5. **Appearance changes are reviewed.** Shared components are compared against screenshot baselines in a pinned environment. A baseline changes only through an explicit update that shows in review.
6. **Every user-facing change comes with evidence.** The agent drives the changed parts of the application, and the change description includes the screenshots and checks it ran.
7. **Production runs are watched.** Uncaught errors are reported with source-mapped stacks, field Core Web Vitals are tracked at the 75th percentile, and critical journeys are probed on a schedule.

## Proposal

The proposal has six parts, ordered from most to least deterministic. A running application comes first, because nothing else can run without it. The route sweep comes next, because it checks every page on every change with no judgment involved, and it carries most of the weight. Budgets and visual baselines follow, because they are deterministic but need tuning. The agent's own inspection is fifth, because it depends on judgment and can only be partly enforced. Monitoring after release is last, because it finds problems only after users have met them.

### 1. A running application that reports its own errors

#### One command to start, one place to look

An agent can only verify an application it can start. The project has one command that starts the development server and one that builds and serves the production build, each printing the address it serves on. The port is configurable, so that several copies can run side by side, one per working copy, each driven by its own agent [[2]](#sources).

Server output and browser errors go to places the agent can read as text: the terminal, a log file, or a tool interface. One engineering team gives each working copy its own short-lived logs, metrics and traces that the agent can query, and phrases goals as runtime properties such as a startup time or a span duration [[2]](#sources). A project that has a backend benefits from the same: if a person would open a dashboard to check a change, the agent needs a way to query the same data.

#### Framework error reporting

Development servers already collect runtime errors and show them in an overlay in the browser. An overlay is built for people. Agents need the same information as text. Some frameworks now expose it directly. In Next.js 16 and later, the development server exposes a Model Context Protocol (MCP) endpoint at `/_next/mcp`, a standard interface that agent tools can call. Its tools return the current build and browser runtime errors with source-mapped stacks, the location of the development log, the list of routes, and compilation issues without a full build [[11]](#sources). Where a framework offers this, the project configures it so every agent session can reach it. Where it does not, the browser automation in parts 2 and 5 collects the same errors from the page.

#### Development builds that fail loudly

Development builds check more than production builds. React, for example, warns about hydration mismatches in development [[16]](#sources), and its strict mode renders components twice to expose side effects during render. These checks stay on. A warning in development is treated as an error by everything that reads it, including the sweep in part 2, because a warning that is allowed to stay is ignored from then on [[8]](#sources).

### 2. The route sweep

The sweep is a set of browser tests that loads every route of the production build and checks the properties that must hold everywhere. It runs before every merge, and agents run it before saying a change to the interface is finished.

#### What it checks

For each route, in each viewport and colour scheme:

- **The response status** is the one expected, usually 200, and 404 for the not found page.
- **No uncaught errors.** The browser's `pageerror` event reports every exception the page did not catch.
- **No console errors or warnings.** This catches hydration mismatches, framework warnings and errors that code logged instead of throwing.
- **No failed requests.** Every request the page makes succeeds, so a missing image, font or script fails the sweep. The page's own status is checked separately, so the not found page can return 404.
- **No accessibility violations** found by axe-core, an open-source rule engine, with the WCAG A and AA rule sets [[14]](#sources).
- **No sideways scrolling.** The document is no wider than the viewport. This is the most common layout failure on phones.
- **A screenshot is saved** for every route and state. The sweep does not compare it to anything. It is evidence that a reviewer or agent can open without starting the application.

Reduced motion is added as a state wherever the application animates.

#### What it looks like

Problems are collected by a small helper, so each test states only what it checks:

```ts
export function collectProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(`uncaught: ${error.message}`));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type())) {
      problems.push(`console ${message.type()}: ${message.text()}`);
    }
  });
  page.on("requestfailed", (request) => problems.push(`failed: ${request.url()}`));
  page.on("response", (response) => {
    const isPage = response.request().resourceType() === "document";
    if (!isPage && response.status() >= 400) {
      problems.push(`${response.status()}: ${response.url()}`);
    }
  });
  return problems;
}
```

The sweep generates one test per route and colour scheme. Viewports are Playwright projects, so every test runs once per viewport:

```ts
for (const route of routes) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${route.path} in ${colorScheme}`, async ({ page }, testInfo) => {
      const problems = collectProblems(page);
      await page.emulateMedia({ colorScheme });

      const response = await page.goto(route.path);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const scrollsSideways = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      await page.screenshot({ path: testInfo.outputPath("page.png"), fullPage: true });

      expect(response?.status()).toBe(route.status);
      expect(violations.map((violation) => violation.id)).toEqual([]);
      expect(scrollsSideways, "the page scrolls sideways").toBe(false);
      expect(problems).toEqual([]);
    });
  }
}
```

Each failure names the route, the state and the problem: `/lessons/dns in dark: console error: Hydration failed because...`.

#### Where the routes come from

The sweep's list of routes is derived, never written by hand. A hand-written list misses the route added last week. The list comes from the same source the application builds its routes from: a route table, a content catalog, a sitemap, or the framework's own route listing. Dynamic routes contribute one entry per published item, or one representative item per template where there are thousands. A small test checks that every route file in the application has at least one entry in the list, and fails naming the route that is missing.

#### Against the production build

The sweep loads the production build, served the way it will be served, because that is what users get. Some failures exist only there: an environment variable missing at build time, a page that is statically rendered with the wrong data, an asset path that only breaks after bundling. The development checks in part 1 cover the edit loop, and the sweep covers what ships.

#### Keeping it deterministic

- **No fixed waits.** A test waits for a condition, such as the page's load event or an element appearing, never for a number of milliseconds.
- **No real network beyond the application.** Third-party requests are either served locally or blocked and listed, so a slow external service cannot fail the sweep.
- **No retries.** A sweep failure is a real failure. If it is not, the cause is fixed.
- **No silent exceptions.** A console message or request that is expected, such as one from a known third-party script, goes in a single list of named exceptions, each with a reason. Nothing is filtered inside a test.

### 3. Performance budgets

A performance budget is a limit that a build is not allowed to exceed. Budgets turn performance from something noticed late into something that fails the change that caused it.

- **Script size per route.** The amount of JavaScript each route sends is read from the build output and compared with a limit. It is exact and does not vary between runs, so it is the first budget to set.
- **Lab timings.** Tools such as Lighthouse CI load each route several times and assert on the median, three runs by default [[18]](#sources). Budgets cover Largest Contentful Paint and Total Blocking Time, the lab measure that stands in for responsiveness. Assertions are errors, not warnings [[18]](#sources).
- **Budgets as a ratchet.** Each limit starts just above the current value. When a route gets smaller or faster, the limit is lowered in the same change. When it gets larger, the budget is raised on purpose, in the change that needs it, where a reviewer sees it.

Lab budgets catch regressions. They do not say whether real users have a good experience, because lab and field measure different things [[19]](#sources). That is what part 6 is for.

### 4. Visual baselines for shared components

Most of the properties in part 2 hold or fail regardless of how a page looks. Appearance itself has no property to check: there is no rule that says a button's corner radius is right. The only available check is comparison with an image a person approved.

A visual comparison takes a screenshot and compares it pixel by pixel with a stored baseline. Playwright's `toHaveScreenshot` writes the baseline on the first run and fails later runs that differ beyond a set threshold [[13]](#sources). Baselines are useful and easily misused, so they follow these rules:

- **Only where appearance is the contract.** Baselines cover shared building blocks: the primitives page of a design system, each component in each state, and fixed frames of diagrams or charts. They do not cover content pages, which change for good reasons every week and would teach everyone to update baselines without looking.
- **One pinned environment.** "Browser rendering can vary based on the host OS, version, settings, hardware, power source... headless mode, and other factors" [[13]](#sources). Baselines are generated and compared only inside one container image with a pinned browser version and installed fonts, both locally and in continuous integration.
- **Nothing that moves.** Animations are disabled, the caret is hidden, and regions with dynamic content are masked.
- **Updates are deliberate.** Baselines change only through the runner's update flag (`--update-snapshots`), in the same change as the code that changes the appearance. The new images are part of the change, so a reviewer sees the before and after side by side.

A stored baseline is a snapshot, and snapshots are usually a poor kind of test because they state no expected value and can be regenerated with one flag. Visual baselines are accepted here for one reason: for appearance, a reviewed image is the only expected value there is. That is why they stay narrow, run in a pinned environment, and change only where a person will see it.

### 5. The agent drives the change and keeps evidence

Parts 2 to 4 check properties that hold on every page. They do not check that a change does what was asked. A new filter can load without errors and still filter the wrong thing. So before an agent reports a user-facing change as finished, it uses the application the way a user would.

#### What the agent does

1. Starts the application and opens every page the change affects, including at least one page that uses a changed shared component.
2. Performs the changed interaction: clicks, types, uses the keyboard, and checks the result against the request.
3. Reads the framework's error report (part 1) and the page's console and failed requests after interacting, because some errors appear only after a click.
4. Takes screenshots at phone and desktop width, in light and dark colour schemes, of each changed state.
5. Runs the route sweep.
6. Reports what it checked, the commands it ran and their results, and attaches the screenshots to the change description [[22]](#sources).

#### How the agent drives the browser

Agents act on pages more reliably through an accessibility snapshot than through screenshots. An accessibility snapshot is a text tree of the page's roles, names and states, the same tree a screen reader uses, with a reference for each element. Playwright's MCP server returns one after every action. It costs fewer tokens than an image, points at exact elements instead of guessed coordinates, and gives the same structure for the same page [[12]](#sources). Acting through roles and names also exercises the page's accessibility: a control the agent cannot find by name is a control a screen reader user cannot find either.

Screenshots are for looking, not acting. They show what the accessibility tree cannot: layout, colour, spacing, canvas drawings and charts [[12]](#sources). Agents use them to check appearance and keep them as evidence. The tools in use in industry, such as browser automation through Playwright or Puppeteer and Chrome's DevTools for agents, give the agent a page to drive, its console and network, and screenshots [[1]](#sources) [[2]](#sources) [[10]](#sources). DevTools for agents also records performance traces and runs Lighthouse audits [[10]](#sources). One engineering team has its agent record a video of a bug before fixing it and another after, as evidence of the fix [[2]](#sources).

The project picks one browser tool as the default and documents it, preferably on the same browser engine as the sweep, so that what the agent sees and what the sweep checks agree.

#### Known blind spots

- **Native browser dialogs.** Alerts, confirms and prompts can be invisible to browser automation, and features that relied on them were buggier as a result [[1]](#sources). Interfaces use in-page dialogs instead.
- **Vision has limits.** An agent looking at a screenshot can miss a misalignment of a few pixels [[1]](#sources). Visual baselines (part 4) catch what a glance does not.
- **This step needs judgment.** Whether a change does what was asked cannot be checked mechanically. What can be enforced is that evidence exists: a change template with a section for screenshots and checks run, and a check at the end of an agent session that the sweep ran after the last edit.

### 6. Verification after release

Checks before release run on one machine with known data. After release, the same properties are checked on real users' runs.

- **Error monitoring.** Uncaught errors and recoverable framework errors, such as hydration mismatches, are reported from the browser and the server to an error tracker, with source maps so stacks point at the original code. React lets an application handle recoverable and caught errors itself [[16]](#sources), so they can be reported rather than only logged to the console.
- **Field performance.** Core Web Vitals are measured from real page loads: Largest Contentful Paint within 2.5 seconds, Interaction to Next Paint within 200 milliseconds, and Cumulative Layout Shift of 0.1 or less, at the 75th percentile, separately for mobile and desktop [[19]](#sources). Field data, not lab data, decides performance priorities [[19]](#sources).
- **Black-box probes.** A scheduled job runs the critical journeys against the live site from outside, as a user would. Black-box checks are symptom-oriented and show problems that are happening, not predicted. They complement the internal view of logs and metrics [[20]](#sources).
- **Preview deployments.** Where the hosting platform builds a preview of each change, the route sweep runs against the preview's address as well, because the preview is served by the same infrastructure as production.
- **Canary releases** for applications with a backend. A canary sends a change to a small share of traffic first and compares its error rate and latency with the rest before continuing [[21]](#sources).
- **Agents can read it.** Error reports, logs and metrics are available to agents through the same kind of text interface as in part 1, so an agent investigating a report starts from the real error rather than a description of it [[2]](#sources).

For a static site with no backend, this reduces to error monitoring, field Core Web Vitals and one probe of the critical journeys.

## Why this works for agents

- **Agents cannot see the screen, so the application has to report to them in text.** Framework error endpoints, logs and accessibility snapshots turn a running application into something an agent can read and act on [[10]](#sources) [[11]](#sources) [[12]](#sources). Without them, the agent's only evidence is that the code compiled.
- **Agents stop when the work looks done, so done has to include running it.** A sweep that fails on any runtime error makes "it compiles" insufficient by construction. Telling agents to verify end to end, and giving them the tools, fixed most premature completion in practice [[1]](#sources).
- **Agents change shared code without checking every user of it.** An agent editing a component looks at the page it was asked about. The sweep loads every route in every state on every change, so the page nobody opened is checked too.
- **Agents copy what they see, including broken pages.** A hydration warning or an accessibility violation left in place becomes part of the codebase the next agent learns from. Failing on every warning keeps the baseline clean.
- **Agents make claims.** Screenshots and recorded checks turn "it works" into something a reviewer can confirm in seconds without starting the application [[22]](#sources).
- **Seeing the rendered result improves the result.** Rendering a change and checking it visually measurably improves agents' front-end fixes and front-end code [[4]](#sources) [[5]](#sources) [[6]](#sources).
- **Agents take the shortest path to green.** A derived route list cannot be shortened, the exceptions list is one file a reviewer reads, and baselines only change in a way that shows in review.

## Research

### Sources

1. [Young 2025, Effective harnesses for long-running agents (Anthropic)](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents). Industry report. Agents marked features complete without end-to-end testing; once told to use browser automation and test as a user would, they mostly verified correctly. Native alert dialogs were invisible to the browser tool, and vision limits made some bugs hard to see.
2. [Lopopolo 2026, Harness engineering (OpenAI)](https://openai.com/index/harness-engineering/). Industry report, self-reported. The application boots once per working copy; the Chrome DevTools Protocol is wired into the agent runtime for DOM snapshots, screenshots and navigation; per-copy logs, metrics and traces are queryable by the agent; videos of the bug and the fix as evidence.
3. [Yang et al. 2025, SWE-bench Multimodal](https://arxiv.org/abs/2410.03859). Peer-reviewed (ICLR 2025). 617 tasks from 17 visual JavaScript libraries; top text-benchmark systems struggle, with the best resolving 12%; images are essential to most tasks.
4. [Huang et al. 2025, Seeing is fixing](https://arxiv.org/abs/2506.16136). Preprint. Rendering each candidate patch to check it visually, together with visual reproduction, resolved 21 more SWE-bench Multimodal issues than the basic workflow.
5. [Sansford et al. 2026, Vision-guided iterative refinement for frontend code generation](https://arxiv.org/abs/2604.05839). Preprint. A vision-language critic of the rendered page improved results by up to 17.8% over three refinement rounds.
6. [Li et al. 2025, ReLook](https://arxiv.org/abs/2510.11498). Preprint. Training web-coding agents with a critic that looks at screenshots; a zero reward for pages that fail to render prevents reward hacking.
7. [Leucker and Schallhart 2009, A brief account of runtime verification](https://www.isp.uni-luebeck.de/sites/default/files/publications/jlap08_1.pdf). Peer-reviewed (Journal of Logic and Algebraic Programming). Defines runtime verification as checking whether a run satisfies or violates a correctness property; relates it to testing with oracles and to model checking; monitors in deployed software as "testing forever".
8. [Sadowski et al. 2018, Lessons from building static analysis tools at Google](https://research.google/pubs/lessons-from-building-static-analysis-tools-at-google/). Peer-reviewed (CACM), industry. Warnings are ignored; checks must be early, actionable and blocking.
9. [Listfield 2017, Where do our flaky tests come from?](https://testing.googleblog.com/2017/04/where-do-our-flaky-tests-come-from.html). Engineering report. Weekly flaky rate by size: 0.5% small, 1.6% medium, 14% large.
10. [Chrome DevTools for agents 1.0 (2026)](https://developer.chrome.com/blog/devtools-for-agents-v1). Official docs. Agents "cannot observe its behavior or inspect its output in a live browser"; an MCP server and command-line tool give agents Lighthouse audits, emulation, performance traces and memory snapshots.
11. [Next.js, Connecting coding agents to the Next.js MCP server](https://nextjs.org/docs/app/guides/mcp). Official docs. Next.js 16 development servers expose `/_next/mcp` with tools for errors, logs, routes, page metadata and compilation issues.
12. [Playwright MCP, Snapshots](https://playwright.dev/mcp/snapshots). Official docs. Accessibility snapshots instead of screenshots: text only, exact element references, deterministic; screenshots still needed for canvas, charts and image-heavy layouts.
13. [Playwright, Visual comparisons](https://playwright.dev/docs/test-snapshots). Official docs. `toHaveScreenshot` baselines; rendering varies with OS, hardware, headless mode and more, so baselines are generated and compared in one environment; `--update-snapshots`.
14. [Playwright, Accessibility testing](https://playwright.dev/docs/accessibility-testing). Official docs. axe-core through `@axe-core/playwright` with WCAG tags; automated testing cannot detect all WCAG violations.
15. [Deque 2021, Automated testing study identifies 57 percent of digital accessibility issues](https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues). Industry report, vendor. Over 2,000 audits, 13,000 pages and nearly 300,000 issues; automated rules found 57% of issues by volume.
16. React docs: [hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot); Next.js docs: [Hydration error](https://nextjs.org/docs/messages/react-hydration-error). Official docs. Mismatches are bugs; causes include time-dependent rendering, browser-only APIs, `typeof window` checks and invalid nesting; development mode warns about mismatches; applications can handle recoverable and caught errors.
17. [Playwright, Page API](https://playwright.dev/docs/api/class-page). Official docs. `pageerror`, `console`, `requestfailed` and `response` events; `emulateMedia` for colour scheme and reduced motion.
18. [web.dev, Performance monitoring with Lighthouse CI](https://web.dev/articles/lighthouse-ci). Official docs. Three runs per URL by default and the median report; assertions can fail the build.
19. web.dev: [Web Vitals](https://web.dev/articles/vitals) and [Why lab and field data can be different](https://web.dev/articles/lab-and-field-data-differences). Official docs. Core Web Vitals thresholds at the 75th percentile; lab and field measure different things, and field data should set priorities.
20. [Google SRE book, ch. 6: Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/). Industry book. White-box and black-box monitoring; black-box checks show active problems as a user sees them; alerts must be actionable.
21. [Google SRE workbook, ch. 16: Canarying releases](https://sre.google/workbook/canarying-releases/). Industry book. Canary against control on error rate and latency; some defects will reach production; most incidents are triggered by binary or configuration pushes.
22. [Claude Code, Best practices](https://code.claude.com/docs/en/best-practices). Official docs. Give the agent a check that comes back pass or fail, including a browser screenshot next to a mockup; ask for evidence, such as the command and its output, or the screenshot.

Figures in sources 1, 2, 9, 15 and 21 are reported by the organisations involved, and source 15 comes from the vendor of the rule engine it measures; it counts issues by volume, not by WCAG criteria covered. Sources 4, 5 and 6 are preprints. SWE-bench Multimodal's abstract gives 617 tasks and its body 619. Not read in full: the results section of source 3, the last third of source 7, the full report behind source 15, and the results sections of sources 4 and 6.

### What we learned

1. Agents left to themselves declare work done once it compiles and their tests pass; giving them a browser and requiring end-to-end checks fixes most of it [1] [22].
2. Engineering teams running agents at scale make the application bootable per working copy and expose its errors, logs and metrics to the agent as text [2] [11].
3. Rendering the result and checking it visually improves agents' front-end work, both in repair [3] [4] and in generation [5] [6]. The sources measure benchmark results, not production codebases.
4. Agents act more precisely through accessibility snapshots than through screenshots, but screenshots remain necessary for appearance [12].
5. Many runtime failures, hydration mismatches in particular, compile, pass lint and are reported only in the browser [16] [17].
6. Automated accessibility rules catch a large share of issues, but not all [14] [15].
7. Pixel comparisons are only reliable in one pinned environment [13]. Large, browser-level tests are the flakiest kind [9], so determinism has to be designed in.
8. Lab performance numbers vary and differ from field data; budgets use medians, and priorities come from the field [18] [19].
9. Some defects reach production whatever is checked first; black-box probes and canaries find them as early as possible [20] [21].
10. No source studies a route sweep run on every change by an agent. Running it on every route, in every state, and failing on warnings goes further than the sources, on the reasoning that agents change shared code without opening every page that uses it, and that warnings are ignored [8].

## Alternatives considered

- **Rely on end-to-end tests alone.** End-to-end tests already drive the application in a browser, and adding runtime checks to them costs nothing extra. Not chosen as the only check because end-to-end tests cover a few critical journeys, while runtime failures can appear on any page. The sweep's checks are added to end-to-end tests too, so a journey also fails on a console error.
- **Visual baselines for every page.** They catch any change in appearance anywhere. Not chosen because content pages change often for good reasons. Baselines that change every week get updated without being looked at, which makes them worthless.
- **A hosted visual review service.** Services that render components in several browsers and keep baselines for review handle the pinned environment for the project and give reviewers a good interface. Not chosen as the default because they add an external dependency and a cost, and a pinned container gives the same determinism for one browser. They become the better choice when several browsers must look identical.
- **A vision-model critic as a gate.** A model that looks at every page and judges it can catch problems no rule describes, and the research shows it improves front-end output [5] [6]. Not chosen as a gate because its verdict is not deterministic and costs a model call per page. It belongs in the agent's own inspection (part 5), not in a check that fails a change.
- **Manual testing by a person before every merge.** A person catches what no tool does. Not chosen as the main check because it does not scale with agents making many changes, and it cannot see every page in every state. People review the evidence the agent attaches instead.
- **Lighthouse audits on every route as the only check.** Lighthouse covers performance, accessibility and best practices in one tool. Not chosen alone because it does not fail on console warnings, failed requests or sideways scrolling in the way the sweep needs, and its lab timings vary [18]. It is used for performance budgets.
- **Do nothing before release and rely on monitoring.** Users find every problem, and monitoring is needed anyway. Not chosen because it moves every runtime failure to after release, where it reaches users and is expensive to trace back to the change that caused it.

## Tradeoffs and risks

- **The sweep grows with routes and states.** Routes times viewports times colour schemes can become thousands of page loads. Tests run in parallel and can be sharded. Where one template serves thousands of items, a representative sample per template keeps the run short.
- **A build is needed.** The sweep loads the production build, which takes longer than the edit loop. Agents rely on part 1 while editing and run the sweep before saying they are done.
- **The exceptions list can grow.** Each entry is named and has a reason, and the list is one file, so its growth shows in review.
- **Automated accessibility rules are partial.** Passing axe does not mean a page is accessible [14]. Keyboard and screen reader checks of new interactive components remain a manual step.
- **Visual baselines need a container runtime** and can still be flaky through fonts and anti-aliasing. Thresholds and masks are kept tight and reviewed when they change.
- **Lab budgets can be noisy.** Medians reduce variance but do not remove it. Script size budgets are exact and carry the most weight.
- **Agent inspection is only partly enforced.** Whether the change does what was asked stays a judgment. The evidence makes that judgment quick for a reviewer.
- **Monitoring sends data to a service.** Error reports and field metrics leave the user's browser. They carry no personal data beyond what is needed, and the project's privacy notice says what is collected.

Revisit if the sweep outgrows its time budget, if visual baselines are updated without review, if errors reach users that the sweep should have caught, or if frameworks and browser tools gain built-in checks that replace parts of this design.
