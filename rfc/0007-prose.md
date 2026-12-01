# RFC 0007: Prose

## Summary

Some rules in a codebase are judgment calls that no type, lint rule, test or script can check: whether a failing test or the code is wrong, whether a change is large enough to need a design record, how user-facing copy should read. Agents learn these rules from prose, in instruction files such as `AGENTS.md` that are loaded into their context. Prose is the weakest way to state a rule. Nothing fails when an agent skips it, every line costs context on every task it is loaded for, and it goes stale without anyone noticing. Controlled studies found that instruction files did not generally raise agent success rates and raised cost by over 20%, although agents did follow the instructions in them [[1]](#sources). Adherence falls as the number of instructions grows [[3]](#sources).

This RFC treats prose as the last resort and keeps it small, true and shrinking. A rule goes in prose only when no check can express it and an agent would get it wrong without it. Prose lives in short `AGENTS.md` files placed next to the code they govern, from most often loaded to least: a root file, folder files, and longer documents that are read only when a task needs them. Each rule is written as a specific instruction with its reason. A script checks every instruction file on every change: it fails on files over a line limit, on paths, links and commands that do not exist, and on shouted emphasis. A rule that later gets a check is deleted from prose in the same change.

## Problem

An instruction file is context, not configuration. The agent reads it and tries to follow it, but nothing guarantees compliance [[11]](#sources). Agents do follow instructions they are given: in one study, a tool named in a context file was used far more often than when it was not named [[1]](#sources). The problem is not that prose is ignored. It is that prose is weak evidence of correctness, it competes for attention with the task itself, and nothing tells anyone when it becomes wrong.

### Prose that describes instead of instructs

The most common content in instruction files is description: an overview of the architecture, a tree of folders, the list of technologies. In a study of 2,303 context files from 1,925 repositories, architecture appeared in 67.7% of files and implementation details in 69.9% [[4]](#sources). A controlled study found that repository overviews, although popular and recommended by tool vendors, did not help agents [[1]](#sources). An agent can list folders and read code itself, and it does so anyway, so a description costs context without saving work. The same study recommends that human-written context files include only what an agent needs and cannot already find [[1]](#sources). Tool documentation gives the same test: if the agent could find it by reading the code, and would go and look, leave it out [[12]](#sources).

This RFC keeps description out of instruction files. A file states what to do, not what exists.

### Rules that a check could enforce

A rule stated in prose and also enforced by a check exists twice. The check is the version that matters, because it fails. The prose copy costs context on every task, and it drifts: the check's selector is narrowed, an exception is added, and the prose still describes the old rule. Tool documentation is direct about this: if something has to happen every time, it belongs in a hook or a check, not in an instruction file, because instruction files are guidelines an agent may decide do not apply [[12]](#sources).

This RFC keeps enforced rules out of prose. The check's error message is the instruction, and the prose names only the command that runs the checks.

### One long file loaded on every task

Everything in an instruction file is loaded whether or not the current task needs it. Instruction-following degrades as instructions accumulate. In a benchmark of up to 500 simultaneous instructions, the best frontier model reached 68% accuracy at the maximum, and models increasingly failed by leaving instructions out entirely [[3]](#sources). Tool documentation recommends keeping each instruction file under 200 lines, because longer files consume more context and reduce adherence [[11]](#sources). An engineering team that built a product with agents writing all the code reported that one large instruction file failed in predictable ways: it crowded out the task and the code, and when everything was marked important, nothing was [[9]](#sources). Context is a finite budget with diminishing returns, and the goal is the smallest set of high-signal tokens [[13]](#sources).

This RFC caps the length of every instruction file and moves detail that only some tasks need into files that load only for those tasks.

### Prose that goes stale

Prose is not compiled or run, so it is the first thing to fall behind the code. In a study of 1,500 Java projects and over 3.3 million commits, only 13% to 20% of code changes came with a change to the related comments [[6]](#sources). Inconsistency is costly: in another study, changes that left code and comments inconsistent were about 1.5 times more likely to introduce a bug than consistent changes [[7]](#sources). Instruction files carry the same risk with a larger reach, because an agent treats their content as authoritative on every task. A file that names a moved path or a removed command sends the agent looking for something that is not there. Engineering guidance for documentation puts it plainly: dead docs misinform and slow people down, and a small set of fresh, accurate docs beats a large set in disrepair [[8]](#sources).

This RFC checks every path, link and command an instruction file names on every change, and requires prose to change in the same change as the code it describes.

### Instructions without reasons, or shouted

A bare rule such as "never use X" tells an agent what to avoid but not why, so it cannot tell when the rule applies to a new case. Model documentation shows that giving the reason behind an instruction lets the model generalise from it, and that telling a model what to do works better than telling it what not to do [[14]](#sources). The common reaction to a rule that is not followed is emphasis: capital letters, "IMPORTANT", "MUST". Current models are more responsive to instructions than earlier ones, so emphasis now tends to make them overapply a rule [[14]](#sources). Emphasis also does not fix the usual cause of a missed rule, which is a file long enough that the line gets lost; a rule that still gets missed belongs in a check [[12]](#sources).

This RFC requires a short reason for each rule and rejects shouted emphasis.

### Copies of the same rules for each tool

Different agents have read different file names: `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `.github/copilot-instructions.md`. Projects often keep several of these side by side. In a study of 1,000 repositories, 42.2% of popular repositories with instruction files kept more than one format, and 16.1% of the matching sections compared across formats had diverged [[5]](#sources). Each copy is another place for a rule to drift.

This RFC keeps one file format, `AGENTS.md`, as the single source.

## Goals

1. **Every prose rule is a judgment call, a command or a link.** No line describes what an agent can find by reading the code, and no line restates a rule a check enforces. Checked in review of every change to an instruction file, using the admission test in part 1.
2. **Instruction files are short.** Every `AGENTS.md` file is at most 150 lines. Checked on every change.
3. **Instruction files are true.** Every path in a code span exists, every relative link resolves, and every package script named exists. Checked on every change.
4. **Rules have one source.** Instructions live only in `AGENTS.md` files. Any tool-specific instruction file starts by importing the `AGENTS.md` beside it. Checked on every change.
5. **Rules are written to be followed.** Each rule is a specific instruction with a reason, and no file uses shouted emphasis. Emphasis is checked on every change; the rest in review.
6. **Prose shrinks over time.** A rule that gets a check is removed from prose in the same change that adds the check. Checked in review of every change that adds a check.

## Proposal

![Where prose lives: a root AGENTS.md loaded on every task, folder AGENTS.md files loaded for work in that folder, and linked documents read only when a task needs them, with checks on every change underneath](assets/0007-prose-layers.svg)

The proposal has five parts. Deciding what goes in prose comes first, because a rule that should be a check or should not exist at all is the most expensive kind of prose, and no amount of good writing fixes it. Where prose lives comes second, because placement decides how often each line is loaded. How each rule is written comes third. The last two parts keep prose true and push it down into checks over time.

### 1. The admission test

A rule goes in prose only when all three of these hold:

- **No check can express it.** If a type, a lint rule, a test, a script or a runtime check could catch the mistake, write that check instead. A check fails, runs on every change, and states its fix in its error message. The prose for an enforced rule is at most the command that runs the checks.
- **An agent would get it wrong without it.** If an agent can find the answer by reading the code, and would look, the rule is noise [[1]](#sources) [[12]](#sources). Rules worth keeping are the ones that are not visible in the code: why something is the way it is, which of two plausible options is correct here, and what to do when a check cannot decide.
- **It applies to most tasks in the file's scope.** A rule that only matters for one folder goes in that folder's file. A rule that only matters for one kind of rare task goes in a linked document.

What passes the test is usually short:

- **The command that defines done**, such as `npm run verify`, and the faster commands to run after each edit. An agent cannot guess which of several scripts is the authority.
- **Judgment calls.** When a test fails, fix the code; change the test only when the intended behaviour changed, in the same change, and say so. Write a design record before adding a dependency or changing folder rules. Use the project's terms in user-facing copy.
- **Non-obvious constraints, with their reason.** A version pinned because a newer one breaks a plugin, or a generated file that is overwritten on build. Where such a constraint can become a check, it becomes one.
- **Links** to folder files and to longer documents, with one line on when to read each.

What fails the test stays out:

- **Overviews and directory trees.** The agent reads the tree itself, and overviews did not help in controlled tests [[1]](#sources).
- **Rules a check enforces.** They live in the check and its message.
- **Generic advice** such as "write clean, tested code". Models already act on it, and it dilutes the rules that matter.
- **Procedures and templates.** A sequence of steps to create a file is better as a generator or script, which cannot be followed wrongly and costs no context until it runs.
- **History and rationale at length.** The reasons behind a design belong in its design record, linked from the instruction file.

### 2. Where prose lives

Prose is placed by how often it needs to be loaded. The less often a file is loaded, the more detail it can afford.

#### `AGENTS.md` as the single format

`AGENTS.md` is an open, plain Markdown format read by most coding agents. Agents read the nearest `AGENTS.md` in the directory tree, so the closest file takes precedence [[10]](#sources). Claude Code reads `AGENTS.md` in place of `CLAUDE.md` when no `CLAUDE.md` exists [[11]](#sources). One format means one copy of each rule.

A project keeps no other instruction formats. If a tool ever needs something only it understands, its file starts by importing the `AGENTS.md` beside it, for example a `CLAUDE.md` whose first line is `@AGENTS.md`, and adds only the tool-specific lines below it [[11]](#sources).

#### The root file

The root `AGENTS.md` is loaded on every task, so it holds only what every task needs: what the project is in a sentence or two, the command that defines done, judgment calls that apply everywhere, and links to the folder files and documents. One team that works this way describes its root file as a map, not a manual, at roughly 100 lines [[9]](#sources).

A root file has this shape:

```md
# Example

A web application for splitting shared expenses.

## Done

A change is finished when `npm run verify` passes. After each edit, run `npm run test:related` on the files you changed.

## Rules

- When a test fails, fix the code. Change a test only when the intended behaviour changed, in the same change, and say so in the description, because a test edited to pass hides the bug it found.
- Write a design record in `rfc/` before adding a dependency or changing folder rules, because those decisions are hard to undo.

## More

- `rfc/AGENTS.md`: how design records are written. Read before writing one.
```

#### Folder files

A folder `AGENTS.md` holds judgment calls that apply only to work in that folder, such as how lessons are written in a content folder or how design records are written in a design folder. Agents load these files when they work in the folder, and the nearer file takes precedence [[10]](#sources) [[11]](#sources). A folder file refines the root file and never contradicts it, because when two instructions contradict each other an agent may pick either one [[11]](#sources).

A folder gets its own file only when it has rules of its own. An empty or near-empty folder file is noise.

#### Linked documents

Design records, guides and references are read only when a task needs them, so their length costs nothing on other tasks. This is the same approach agents already take with code: keep lightweight references such as file paths in context, and load the content when it is needed [[13]](#sources). The instruction file links to the document and says when to read it.

`README.md` stays the entry point for people. An instruction file does not repeat it; content that both audiences need lives in the README, and the instruction file adds only what an agent needs beyond it [[1]](#sources) [[10]](#sources).

### 3. How each rule is written

Each rule is one bullet that a reviewer could check was followed.

- **Specific.** "Use the shared `Button`, not a styled `button`" can be followed and checked; "keep components consistent" cannot. Specific, concise instructions are followed more consistently [[11]](#sources).
- **Say what to do.** Where a rule forbids something, it names the alternative. Positive instructions work better than prohibitions [[14]](#sources).
- **Give the reason in a clause.** "..., because a test edited to pass hides the bug it found." The reason lets the agent apply the rule to cases the author did not foresee, and recognise the cases where it does not apply [[14]](#sources). It also lets a later reader tell whether the rule still holds.
- **No shouted emphasis.** No words in capitals such as "IMPORTANT", "MUST" or "NEVER", and no bold used for urgency. A rule that is missed needs a shorter file or a check, not a louder line [[12]](#sources) [[14]](#sources).
- **Exact names in code spans.** Commands, paths and script names go in backticks, so the check in part 4 can verify them.
- **Point at examples rather than pasting them.** Name one canonical file that shows the pattern. A few canonical examples work better than a list of edge cases [[13]](#sources), and a path is checked where a pasted snippet would drift.

### 4. Keeping prose true

A script checks every `AGENTS.md` file in the repository and runs as part of the command that defines done. Each failure names the file and the fix.

- **Line limit.** A file over 150 lines fails, with a message to move detail that only some tasks need into a folder file or a linked document. The limit sits between the roughly 100 lines one team found workable for a root file [[9]](#sources) and the 200 lines tool documentation gives as an upper target [[11]](#sources). Each file is checked on its own; an agent working deep in the tree loads several, which is a further reason to keep each short.
- **Paths exist.** Every path in a code span must exist, relative to the file or to the repository root. Placeholders such as `NNNN` and glob patterns are skipped.
- **Links resolve.** Every relative Markdown link must point at a file that exists, and every `#anchor` at a heading in it.
- **Commands exist.** Every `npm run <name>` must name a script in `package.json`.
- **No shouted emphasis.** Emphasis words written in capitals (`IMPORTANT`, `CRITICAL`, `MUST`, `NEVER`, `ALWAYS`) fail outside code spans, with a message to state the reason instead or move the rule into a check. Acronyms are unaffected because only this list is matched.
- **One format.** Other instruction formats (`.cursorrules`, `.cursor/rules`, `.github/copilot-instructions.md`) fail. A `CLAUDE.md` passes only if it imports the `AGENTS.md` beside it.

These checks cover references, not meaning: a sentence can be wrong while every path in it exists. So prose follows the documentation rule used by large engineering organisations: change the documentation in the same change as the code it describes, and delete dead documentation rather than leave it [[8]](#sources). Because renaming a path or a script breaks the check, the most common kind of staleness cannot be merged.

### 5. Pushing rules down

The prose layer is meant to shrink. A rule in prose is a check that has not been written yet, or a judgment call that genuinely has no check.

- **A mistake corrected twice gets a check.** When an agent breaks the same prose rule a second time, the fix is a check at the lowest layer that can express it, not a louder sentence [[12]](#sources).
- **The prose goes when the check lands.** The change that adds a check deletes the prose that stated the rule, so the rule has one source and the file gets shorter.
- **Every edit to an instruction file passes the admission test.** Review applies part 1 to each added or changed line. Lines that fail are cut, even when they are true.

Instruction files tend to grow through frequent small additions, and deletions are small [[4]](#sources). These two habits, deleting prose when a check lands and testing every addition, are what make the file get shorter instead.

## Research

### Sources

1. [Gloaguen et al. 2026, Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988). Peer-reviewed (ICLR). Context files did not generally raise success and raised inference cost by over 20%; instructions in them were followed; repository overviews did not help.
2. [Lulla et al. 2026, On the Impact of AGENTS.md Files on the Efficiency of AI Coding Agents](https://arxiv.org/abs/2601.20404). Workshop paper (JAWs 2026). On 124 pull requests from 10 repositories with one agent, a root `AGENTS.md` cut median run time by 28.6% and mean output tokens by about 20%. Correctness was not measured.
3. [Jaroslawicz et al. 2025, How Many Instructions Can LLMs Follow at Once?](https://arxiv.org/abs/2507.11538). Preprint. Across 20 models, accuracy fell as instructions rose to 500; the best reached 68%. Failures were mostly omissions. One task type only.
4. [Chatlatanagulchai et al. 2025, Agent READMEs](https://arxiv.org/abs/2511.12884). Preprint. 2,303 context files from 1,925 repositories: mostly build commands, implementation details and architecture; hard to read; grow through frequent small additions.
5. [Shanto et al. 2026, Toward an Evidence-Based Template for Agent Instruction Files](https://arxiv.org/abs/2611.02383). Preprint. 3,387 files from 1,000 repositories: 42.2% of popular repositories with instruction files keep several formats; 16.1% of compared sections had diverged.
6. [Wen et al. 2019, A Large-Scale Empirical Study on Code-Comment Inconsistencies](https://www.inf.usi.ch/faculty/lanza/PUBS/P/Wen2019a.pdf). Peer-reviewed (ICPC). 1,500 projects, 3.3 million commits: 13% to 20% of code changes came with a comment change.
7. [Radmanesh et al. 2024, Investigating the Impact of Code Comment Inconsistency on Bug Introducing](https://arxiv.org/abs/2409.10781). Preprint. Changes leaving code and comments inconsistent were about 1.5 times more likely to introduce a bug. 32 Apache Java projects.
8. [Google documentation best practices](https://google.github.io/styleguide/docguide/best_practices.html). Official guidance, industry. Minimum viable documentation; update docs in the same change as code; delete dead docs.
9. [Lopopolo 2026, Harness engineering (OpenAI)](https://openai.com/index/harness-engineering/). Industry report, self-reported. One large instruction file failed; a root `AGENTS.md` of roughly 100 lines as a map; linters and CI keep documentation current.
10. [AGENTS.md](https://agents.md/). Specification. Plain Markdown read by most coding agents; the nearest file in the tree takes precedence.
11. [Claude Code: memory](https://code.claude.com/docs/en/memory). Official docs. Instruction files are context, not enforced; keep each under 200 lines; specific instructions are followed more consistently; contradictions are resolved arbitrarily; `AGENTS.md` is read when no `CLAUDE.md` exists, or imported with `@AGENTS.md`.
12. [Claude Code: best practices](https://code.claude.com/docs/en/best-practices). Official docs. Include only what the agent cannot find in the code; rules that must always hold belong in hooks or checks; emphasis does not fix a missed line.
13. [Anthropic 2025, Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents). Industry report. Context is a finite budget; aim for the smallest set of high-signal tokens; load detail just in time; prefer a few canonical examples.
14. [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices). Official docs. Explaining why helps the model generalise; say what to do rather than what not to do; emphatic language now causes overtriggering.

Sources 9 and 13 describe the authors' own systems and are self-reported. Source 1 gives slightly different cost figures in its abstract and body; the abstract's "over 20%" is used here. Source 3 measures keyword instructions in one writing task, so its numbers show a trend rather than a limit for instruction files. The Codex documentation on how it combines instruction files could not be read and is not cited.

### What we learned

1. Agents follow instructions in context files, but the files do not reliably raise success, and descriptive content such as overviews does not help [1] [4].
2. A small root instruction file can make an agent faster and cheaper on the same tasks [2]. This does not conflict with finding 1: [2] measured time and tokens with one agent, [1] measured success across several. Both support a short file over none or a long one.
3. Adherence falls as instructions accumulate, so every line has a cost beyond its own tokens [3] [11] [13].
4. Prose drifts from code unless it changes in the same change, and drift causes bugs [6] [7] [8].
5. Projects that keep several instruction formats see them diverge [5].
6. The reason behind an instruction, and a positive phrasing, make it more likely to be applied correctly; emphasis does not [14] [12].
7. Teams that work with agents at scale keep the root file short, link to longer documents, and check the documents mechanically [9].

This RFC goes further than its sources in three places: the exact 150-line limit, the ban on shouted emphasis as a check rather than advice, and the three-part admission test. Each is derived from the sources above rather than measured directly.

## Alternatives considered

- **No instruction files at all.** The best case: no context cost and nothing to go stale, and one controlled study found files did not raise success on average [1]. Not chosen because a few things cannot be discovered from the code or checked by a tool, such as which command defines done and what to do when a test fails, agents do follow such instructions [1], and a short file cut run time and tokens [2].
- **One complete root file.** The best case: one place to read and edit. Not chosen because it loads every rule on every task, adherence falls as instructions accumulate [3], and teams that tried it report it crowded out the task [9].
- **Generated instruction files.** Tools can write an instruction file by reading the repository. The best case: no effort and complete coverage. Not chosen because generated files lowered success slightly and raised cost in a controlled study [1], and they consist mostly of description an agent can find itself.
- **Tool-specific formats with path rules.** Some tools load rule files by glob pattern, which scopes rules more precisely than folders. Not chosen because each tool needs its own copy, copies diverge [5], and nested `AGENTS.md` files give folder scoping that most agents read [10].
- **Procedures as on-demand skills or guides.** The best case: detailed steps that cost nothing until loaded. Kept for genuinely long reference material as linked documents, but not the default for procedures, because a generator or script carries out the steps with no room for error.
- **A ratchet on total prose lines.** A recorded maximum across all instruction files would make growth a deliberate act. Not chosen because the per-file limit already bounds what any task loads, and a ratchet would penalise adding a real judgment call as much as adding noise.
- **A scheduled agent that compares prose with code.** Some teams run an agent that looks for stale documentation and opens fixes [9]. The best case: it catches wrong meaning, which the reference checks cannot. Not chosen yet because it needs model calls and review on a schedule, and the reference checks catch the most common staleness. Worth revisiting if stale prose that passes the checks is found.

## Tradeoffs and risks

- **Judgment rules are still unenforced.** Nothing fails when an agent skips a prose rule. This is the reason the layer is kept small and rules move into checks when they can.
- **The line limit can push useful detail out of view.** Detail moved to a linked document is only read if the agent follows the link. Each link says when to read it, and a rule that is missed because it was moved is a candidate for a check.
- **The checks verify references, not meaning.** A sentence can be wrong while every path in it exists. Same-change updates and review cover the rest.
- **Tools load instruction files differently, and change.** Most agents read the nearest `AGENTS.md`, but loading rules for nested files and for `CLAUDE.md` alongside `AGENTS.md` differ by tool and version [10] [11]. If a tool stops reading `AGENTS.md`, the fix is a one-line import file for that tool, not a copy.
- **The evidence is young.** Most studies of instruction files are recent preprints with one or a few agents, and the strongest instruction-count study uses a single task type [2] [3]. The direction is consistent across sources; the exact numbers are not settled.

Revisit if controlled studies show longer instruction files raising success, if the main agents stop reading `AGENTS.md`, or if stale prose that passes the checks keeps appearing.
