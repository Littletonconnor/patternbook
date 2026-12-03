# RFC 0008: Topic research

## Summary

A lesson can only be as accurate as its author's understanding, and an author who explains a mechanism from half-knowledge writes confident errors that readers cannot detect. AI tools make it fast to collect information about a topic, but collecting is not understanding. A randomized study of AI help while learning a new library found the AI group scored 17% lower on a follow-up quiz [[2]](#sources), and the citations of AI search tools often fail to support what they claim [[3]](#sources) [[4]](#sources). Speed in gathering does not turn into expertise or into accuracy on its own.

This RFC sets out a fixed research process that runs before writing about any topic. It takes about three hours per topic, split over at least two sessions on different days. Primary sources (specifications, official documentation, source code, papers) are the authority. AI is used to map the topic, point to sources, quiz the author and challenge their explanation, never as the source of a fact. The author proves understanding by explaining the topic without notes, answering a written list of questions from memory, and reproducing the mechanism by running it. Every claim that reaches a lesson traces to a source the author has read. The process ends on exit criteria, not on the clock.

## Problem

Writing an explanation for others requires more than recognising the material. The author has to know the mechanism well enough to choose what to leave out, predict where a reader will go wrong, and be right about the details. The common ways of preparing fall short of that in five ways.

### Feeling of understanding without understanding

Reading and recognising material feels like learning. It is a poor guide to whether the material can be recalled or explained. In a study of how students learn from worked physics examples, students who later solved problems poorly said they understood the examples 85% of the time when their problem solving showed they had not [[8]](#sources). A review of ten common study techniques rated rereading and highlighting, the two that students report using most, as low utility, because they "do not consistently boost students' performance" [[5]](#sources).

The same illusion appears with AI help. In a field experiment with nearly a thousand high school mathematics students, students with unrestricted access to a chat assistant improved their practice grades by 48%, then scored 17% worse than the control group on an exam once access was removed. Students were also overly optimistic about how much they had learned [[1]](#sources). This changes the process by requiring checks of understanding that do not depend on the author's own impression: recall without notes, answering questions, and running the thing.

### Delegating the thinking

How an AI tool is used decides whether it helps learning. In a randomized controlled trial with 52 mostly junior engineers learning a new asynchronous Python library, the group with AI help averaged 50% on a follow-up quiz against 67% for the group without it, and did not finish significantly faster. The gap was largest on debugging questions. The participants who delegated code writing or debugging to the assistant scored lowest, under 40%. The participants who asked conceptual questions, or asked for explanations alongside generated code, scored 65% or higher [[2]](#sources). A survey of 319 knowledge workers found that higher confidence in AI was associated with less critical thinking, and higher self-confidence with more [[9]](#sources). This changes the process by limiting AI to roles that make the author think: mapping, questioning, quizzing and arguing.

### AI output that looks sourced but is not

AI research tools present answers with citations, and the citations look like evidence. Often they are not. An audit of four generative search engines found that only 51.5% of generated sentences were fully supported by their citations, and only 74.5% of citations supported the sentence they were attached to [[3]](#sources). A later comparison of eight AI search tools found they answered more than 60% of queries incorrectly, fabricated or broke links, and that premium versions were more confidently wrong than free ones [[4]](#sources). One vendor's documentation for its research agent says it "can sometimes hallucinate facts", "may struggle with distinguishing authoritative information from rumors", and "often fail[s] to convey uncertainty accurately" [[10]](#sources). This changes the process by treating every AI statement as a lead to check against a primary source, never as a fact.

### Reading without a method

Reading a specification or paper from start to finish, once, spends the most time on the parts that matter least, and gives no sense of which sources are authoritative. Established reading methods do it in passes: a quick pass to decide whether a source is worth reading, a careful pass to understand its main argument and evidence, and, for the few sources that matter most, a pass deep enough to rebuild the work [[6]](#sources). Professional fact checkers judge a source by leaving it and reading what other sources say about it, rather than by studying the source itself [[11]](#sources). This changes the process by giving each source a pass budget and checking credibility across sources.

### Cramming

Studying a topic in one long block feels efficient and works for a test the same afternoon. It is a poor way to remember material for longer. Distributed practice, spreading study over separate sessions, is one of the two techniques rated high utility for learners of different ages and abilities [[5]](#sources). In a study of more than 1,350 people, the best gap between study sessions grew with how long the material had to be remembered [[7]](#sources). This changes the process by splitting the three hours over at least two days.

## Goals

1. **Every claim traces to a primary source.** Each factual claim in a lesson appears in the topic's claim list with a link to a primary source the author has read. Checked by reviewing the claim list against the lesson draft before publishing: no claim is missing, and none is supported by AI output alone.
2. **The author can explain the topic without notes.** The author writes a closed-book explanation of the topic's core mechanism in the second session, and it has no errors when checked against the sources. Checked by marking the explanation against the claim list.
3. **The author can answer the question list.** The author answers every question on the topic's question list from memory in the second session, and corrects any wrong answer from a source. Checked by the list itself, with each answer marked right or wrong before correction.
4. **The mechanism has been run.** The author has reproduced the topic's behaviour at least once, with commands, code or a trace, and kept the output. Checked by the run log in the research notes.
5. **The lesson addresses at least one real misconception.** The research notes record at least one common misconception or edge case, found in a source, that the lesson corrects. Checked by the notes and the draft.
6. **Research stays within budget unless the exit criteria fail.** A topic takes about three hours over at least two days. Checked by the session dates and times in the notes. Going over is allowed only when goals 1 to 5 are not yet met.

## Proposal

The process is a set of practices, then a schedule that applies them. The practices are ordered by how much they protect accuracy, because an inaccurate lesson is the worst outcome: a reader trusts it and cannot check it.

A **topic** is a group of related lessons, for example a networking topic that holds lessons on DNS, TCP and TLS. The three hours cover the whole topic. Before writing each lesson in it, the author spends a short top-up of about 30 minutes on that lesson's part of the notes, described at the end of the schedule.

### 1. Primary sources are the authority

A **primary source** is the original statement of the thing being described: the specification or standard, the official documentation, the source code, the paper that introduced the idea, or the output of running the system. A **secondary source** describes someone else's work: a blog post, a tutorial, a book chapter, a talk, or an AI answer.

- Every fact in a lesson is checked against a primary source the author has read, at the place the fact is stated. For a DNS lesson that means the DNS specifications and the documentation of the resolver being shown. For a framework lesson it means the framework's documentation and, where the documentation is silent, its source code.
- Secondary sources are used to find primary sources, to learn what readers find confusing, and to discover misconceptions. They are not cited as the support for a fact.
- When primary sources disagree, for example a specification and a widely used implementation, the lesson says so and shows both.
- Credibility of a source outside the official set is judged laterally: the author leaves the page and checks what other sources say about its author or publisher, before reading it closely [[11]](#sources).

This is first because the other practices build understanding, and understanding built on a wrong source is still wrong. AI tools fail most often here, by attaching citations that do not support the claim [[3]](#sources) [[4]](#sources).

### 2. Check understanding by recall and by running, not by feel

The author tests their understanding in ways that do not rely on their impression of it.

- **Closed-book explanation.** At the start of the first session, the author writes what they already know about the topic, without notes. In the second session they write the full explanation again, without notes. The first shows where the work is; the second shows whether it worked. Practice testing, recalling material instead of re-reading it, is the other high-utility technique in the review of study methods [[5]](#sources), and recalling material produced more meaningful learning than building concept maps with the material in view [[12]](#sources).
- **Self-explanation while reading.** For each step of a mechanism, the author writes why it happens, not only what happens. Students who explained worked examples to themselves in this way solved problems far better than students who did not [[8]](#sources).
- **The question list.** From the first session on, the author keeps a list of questions an expert on the topic could answer: why a design choice was made, what happens in a failure case, where the limits are. The list is answered from memory in the second session.
- **Running the mechanism.** The author reproduces the behaviour: sends the DNS query and reads the response, opens the TCP connection and captures the packets, writes the twenty-line program that shows the race condition. The output is kept in the notes. Running the system is the most direct primary source there is, and it settles questions that documents leave open.

This is second because it is how the author knows the first practice has turned into understanding. Without it, reading many correct sources can still leave the author unable to explain them [[1]](#sources) [[5]](#sources).

### 3. Use AI to think with, not to think for

AI is used in roles that make the author do the thinking, and kept out of roles that replace it [[2]](#sources) [[9]](#sources).

- **Mapping.** At the start, AI produces a map of the topic: its subtopics, key terms, the primary sources an expert would read, common misconceptions, and questions an expert could answer. The map is a list of leads. Each source it names is checked to exist before it is read.
- **Explaining a passage.** When a primary source is unclear, the author asks AI to explain that passage, then checks the explanation against the passage.
- **Quizzing.** In the second session, AI writes questions about the topic from the claim list, and the author answers them without notes.
- **Arguing.** AI is given the author's closed-book explanation and asked to find errors, gaps and places a beginner would get lost. Every correction it suggests is checked against a source before it is accepted, because AI tools are poorly calibrated and present errors with confidence [[4]](#sources) [[10]](#sources).
- **Not allowed.** AI does not write the explanation the author is meant to produce, summarise a source the author has not read, or stand as the support for any claim.

A research prompt for the mapping step has this shape:

```text
I am preparing to teach <topic> to working engineers. Do not explain the topic.
List: the subtopics in the order they depend on each other; the primary sources
(specifications, official docs, source code, papers) with exact titles and
section numbers; the five most common misconceptions; and ten questions that
separate someone who understands the mechanism from someone who has read about it.
Mark anything you are unsure of.
```

This is third because the risk it controls is slower learning rather than wrong facts. Practice 1 already stops AI errors reaching a lesson.

### 4. Read in passes

Each primary source gets a reading budget, in passes [[6]](#sources):

- **First pass, about ten minutes.** Title, abstract or introduction, headings, conclusions. Decide whether the source is central, useful for a detail, or not needed.
- **Second pass, up to an hour.** Read the central sources with care, skipping proofs and exhaustive detail. Look closely at diagrams and examples. Write the main argument and its evidence in the notes, and add to the question list.
- **Third pass, only for the one or two sources the topic rests on.** Read deeply enough to rebuild the mechanism: follow every step and challenge every assumption. Running the mechanism (practice 2) is often the third pass for engineering topics.

To find the central sources when the official set is not obvious, the author starts from three to five recent, well-regarded sources and follows the references they share [[6]](#sources).

This is fourth because it decides how the three hours are spent, not whether the result is correct.

### 5. Space the sessions

The three hours are split into two sessions of about ninety minutes, at least a day apart, with recall at the start of the second [[5]](#sources) [[7]](#sources). The gap makes the second session's closed-book explanation a real test, because material that is only held in short-term memory has faded by then. Writing the lessons happens after the second session, and each lesson starts with its top-up, which is a third, short spaced session.

This is last because it changes how well the knowledge lasts, not whether it is right.

### Notes the process produces

Each topic has one research notes file in Markdown, kept in version control and not published. It has five parts:

- **Scope.** The topic's lessons, and the one question each lesson answers.
- **Sources.** Each source read, with its link, which passes it got, and whether it is primary or secondary.
- **Claim list.** Each factual claim the lessons will make, with the primary source and section that supports it. This is the record that goal 1 is checked against.
- **Question list.** The questions, each marked right or wrong when answered from memory, with the correction and its source.
- **Run log.** The commands or code used to reproduce the mechanism, and their output.

The closed-book explanations are kept too, so the before and after can be compared.

### The three-hour schedule

**Session 1, about 90 minutes.**

- **Scope and baseline, 10 minutes.** Write the scope. Write everything already known about the topic without notes, and the questions it raises.
- **Map, 20 minutes.** Ask AI for the map described in practice 3. Check that each named source exists. Merge its questions into the question list.
- **Read, 60 minutes.** First pass over every candidate source, then second passes over the three to five central ones. Fill in the claim list and the question list while reading, writing self-explanations for each step of the mechanism.

**Session 2, at least a day later, about 90 minutes.**

- **Recall, 15 minutes.** Without notes, write the full explanation of the topic and answer the question list. Mark what was wrong or missing.
- **Run, 30 minutes.** Reproduce the mechanism and record the run log. Resolve any question the run answers.
- **Close gaps, 20 minutes.** Third pass where needed. Correct every wrong answer from a primary source.
- **Challenge, 15 minutes.** Give AI the closed-book explanation to find errors and confusing steps, and to quiz on the claim list. Check each correction against a source.
- **Exit check, 10 minutes.** Check goals 1 to 5. Record at least one misconception the lessons will correct. If a goal fails, schedule another session for that part only.

**Lesson top-up, about 30 minutes, before writing each lesson.** Without notes, explain that lesson's mechanism and answer its questions. Re-read the claim list entries and the sources for that lesson. Add any new claim the lesson needs, with its source, before writing it.

## Research

### Sources

1. [Bastani et al. 2025, Generative AI without guardrails can harm learning: Evidence from high school mathematics](https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html). Peer-reviewed (PNAS). Field experiment with nearly a thousand students; unrestricted chat assistant improved practice grades 48% and lowered exam grades 17% against control; a tutor version that gave hints improved practice 127% with no exam harm; students were overly optimistic about their learning. Also read: the [Wharton summary](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education/) (secondary).
2. [Shen and Tamkin 2026, How AI assistance impacts the formation of coding skills (Anthropic)](https://www.anthropic.com/research/AI-assistance-coding-skills). Industry research report with [preprint](https://arxiv.org/abs/2601.20245). Randomized trial, 52 mostly junior engineers; quiz averages 50% with AI against 67% without; time difference not significant; delegation patterns scored under 40%, conceptual inquiry and explanation-seeking patterns 65% or higher. The authors note the small sample.
3. [Liu, Zhang and Liang 2023, Evaluating verifiability in generative search engines](https://arxiv.org/abs/2304.09848). Peer-reviewed (Findings of EMNLP 2023). Four engines; 51.5% of sentences fully supported by citations; 74.5% of citations support their sentence.
4. [Jaźwińska and Chandrasekar 2025, AI search has a citation problem (Tow Center, Columbia Journalism Review)](https://www.cjr.org/tow_center/we-compared-eight-ai-search-engines-theyre-all-bad-at-citing-news.php). Industry report. Eight tools, 1,600 queries; more than 60% answered incorrectly; fabricated and broken links; premium models more confidently wrong. Tested news citation, not technical topics.
5. [Dunlosky et al. 2013, Improving students' learning with effective learning techniques](https://www.psychologicalscience.org/journals/pspi/1529100612453266/). Peer-reviewed review (Psychological Science in the Public Interest). Ten techniques rated; practice testing and distributed practice high utility; self-explanation, elaborative interrogation and interleaving moderate; rereading, highlighting and summarisation low.
6. [Keshav 2007, How to read a paper](https://www.cs.princeton.edu/courses/archive/fall10/cos597B/papers/howtoread-keshav.pdf). Peer-reviewed editorial (ACM SIGCOMM Computer Communication Review). Three-pass method: five to ten minutes, up to an hour, then four to five hours for beginners; literature survey from three to five recent papers and their shared citations.
7. [Cepeda et al. 2008, Spacing effects in learning: a temporal ridgeline of optimal retention](https://pubmed.ncbi.nlm.nih.gov/19076480/). Peer-reviewed (Psychological Science). More than 1,350 participants; the best gap between sessions grows with the retention interval, from about 20 to 40% of a one-week delay to about 5 to 10% of a one-year delay.
8. [VanLehn, Jones and Chi 1992, A model of the self-explanation effect](https://education.asu.edu/sites/default/files/lcl/self-explanation_effect.pdf). Peer-reviewed (Journal of the Learning Sciences). Reports Chi et al. 1989: good solvers produced 15.5 self-explanations per example against 2.7 for poor solvers; poor solvers said they understood 85% of the time when they had not. Secondary for the 1989 study, which could not be read directly; the sample was eight students.
9. [Lee et al. 2025, The impact of generative AI on critical thinking](https://www.microsoft.com/en-us/research/?p=1135061). Peer-reviewed (CHI 2025). Survey of 319 knowledge workers, 936 examples; higher confidence in AI associated with less critical thinking; critical thinking shifts toward verification, integration and stewardship. Self-reported.
10. [OpenAI 2025, Introducing deep research](https://openai.com/index/introducing-deep-research/). Official documentation. Limitations section: can hallucinate facts and make incorrect inferences, may not distinguish authoritative information from rumours, weak confidence calibration. Error rates are self-reported from internal evaluations.
11. [Wineburg and McGrew 2018, Lateral reading and the nature of expertise](https://purl.stanford.edu/yk133ht8603). Working paper, later published in Teachers College Record (2019). Compares how fact checkers, historians and first-year students evaluate online information; fact checkers read laterally. Only the abstract could be read; the published version was not reachable.
12. [Karpicke and Blunt 2011, Retrieval practice produces more learning than elaborative studying with concept mapping](https://pubmed.ncbi.nlm.nih.gov/21252317/). Peer-reviewed (Science). Recall practice produced greater gains in meaningful learning than concept mapping. Only the abstract could be read.

### What we learned

1. Recall beats re-reading for building knowledge that lasts, and spreading study over sessions beats one block [[5]](#sources) [[7]](#sources) [[12]](#sources). The process puts recall at the start of the second session and the lesson top-up for this reason.
2. People who understand less are more likely to believe they understand, both when reading [[8]](#sources) and when working with AI [[1]](#sources). Self-assessment cannot be the exit check.
3. Whether AI helps or harms learning depends on how it is used. Delegating the work harms it; using AI for explanations, conceptual questions or hints does not, and can help [[1]](#sources) [[2]](#sources). The sources agree on direction but differ in setting: high school mathematics, a Python library, and self-reported knowledge work.
4. AI research tools are unreliable at the level of individual claims and their citations, and are confident when wrong [[3]](#sources) [[4]](#sources) [[10]](#sources). The audits are from 2023 to 2025 and tested news and general queries, not technical documentation. Tools have improved since, but no source shows claim-level reliability high enough to publish from without checking.
5. Reading in passes with a time budget, and judging sources from outside, is how experienced readers handle many sources [[6]](#sources) [[11]](#sources). These are expert accounts and observational studies, not controlled trials.
6. This RFC goes further than its sources in two places. No source sets three hours as the right amount: it is a budget chosen to fit a topic of a few short lessons, and the exit criteria decide when research is done. And running the mechanism as a check of understanding comes from engineering practice and the third-pass idea of rebuilding the work [[6]](#sources), not from a learning-science trial.

## Alternatives considered

- **No separate research; write from existing knowledge and check facts while drafting.** Best case: fastest, and for a topic the author already works with daily, most of what is needed is already known. Rejected because the author cannot tell which parts of their knowledge are wrong without testing it [[8]](#sources), and checking while drafting means checking only the facts that come to mind, not finding the misconceptions and edge cases a lesson should address.
- **An AI research report as the research.** Best case: broad coverage with citations in minutes, across more sources than a person would read. Rejected as the research itself, because its claims and citations often fail to match [[3]](#sources) [[4]](#sources), and reading a report is re-reading, which builds little understanding [[5]](#sources). It remains useful as the mapping step.
- **Deep study per topic, such as reading a full book or course.** Best case: real depth, with the author able to answer questions well beyond the lessons. Rejected as the default because the lessons need a bounded depth, and the time multiplies across every topic. The exit criteria allow more time where a topic needs it.
- **Write the draft first, then research the gaps it shows.** Best case: writing exposes gaps quickly and keeps research focused on what the lesson needs. Partly adopted: the closed-book explanations are a draft written to find gaps. Rejected as the whole process, because a draft fixes the structure early, before the author knows which misconceptions matter.
- **A fixed hour count with no exit criteria.** Best case: simple and predictable. Rejected because time spent does not show understanding. The hours are a budget and the goals are the check.

## Tradeoffs and risks

- **Cost.** About three hours per topic plus about thirty minutes per lesson, on top of writing and diagram work. This is the price of accurate lessons and is the most likely part to be cut under time pressure. The claim list is the part to keep if anything is cut, because it protects accuracy directly.
- **Three hours may not be enough.** Topics with deep internals, such as consensus protocols or browser rendering, may need more. The exit criteria make this visible instead of hiding it, and extra time goes only to the failing goal.
- **The evidence is from other settings.** The learning studies used students and junior engineers, some with small samples [[2]](#sources) [[8]](#sources), and one is self-reported [[9]](#sources). None studied an experienced engineer preparing to teach. The direction of the findings is consistent across settings, which is why the process follows them.
- **AI tools change quickly.** Citation accuracy may improve enough that some checks become slower than needed. The rule that every published claim has a primary source does not depend on tool quality, so it stays. Revisit the AI roles if a published, independent audit shows claim-level accuracy for technical sources close to that of the sources themselves.
- **Notes add a file to maintain.** The claim list goes stale if a source changes, for example a new version of a framework. It also makes that staleness findable, because each claim names its source.
- **Revisit** if readers report factual errors in lessons that went through the process, if topics regularly exceed the budget by more than an hour, or if the closed-book checks regularly pass in the first session, which would mean the budget is larger than needed.
