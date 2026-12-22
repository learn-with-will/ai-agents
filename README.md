# AI Agents Learn

A self-paced, content-only course on building AI agents, built on the shared
[course-shell](https://github.com/learn-with-will/course-shell) in its **guided** format: three
tracks, 21 chapters and 82 lessons in a fixed order, from "what is an agent?" to a research agent
with checked quotes, approvals, tracing and evals. One running example, Corner Café's assistant,
grows through the course.

The course isn't tied to one provider. The agents run on Gemini, OpenAI, Claude or a free local model
(Ollama) through one small interface, `cafe/model.py`, that lesson 2.6 writes.

**Live:** <https://learn-with-will.github.io/ai-agents/>

## Tracks

| Track | Chapters | Lessons |
|---|---|---|
| Agent foundations (beginner) | 1–5: AI agents, calling a model, prompts, tools, the agent loop | 20 |
| Building capable agents (intermediate) | 6–14: tool design, structured outputs, context, memory, retrieval, MCP, planning, workflows, multi-agent systems | 33 |
| Agents in production (advanced) | 15–21: prompt injection, guardrails, evals, observability, cost and speed, deployment, research agents | 29 |

Each track ends with a project: the café's order assistant in the terminal (5.5), a catering agent
that plans, reads the café's documents and returns a validated quote (14.5), and a supplier research
agent with checked quotes and an approval gate (21.3). Project 17.5 builds an eval suite for the order
assistant.

## Course layout

```text
course.json                    course metadata, tracks, lesson kinds, brand, home page copy
content/topics.json            the 21 chapters, in order, with their lessons (generated)
content/lessons/*.md           one lesson per file
content/legacy.json            old lesson URLs (the 24-lesson React app) → the new lessons (generated)
content/glossary.json          terms and where each is defined (generated)
quiz/questions.json            practice questions (generated)
revamp/                        outline.json, build.py, quiz and glossary sources, the revamp plan
revamp/code/                   the café's code from the lessons, the stand-in and the test runs
revamp/facts.json              facts that go out of date, with source and date
prompts/                       the authoring contract for this course
```

The 96 short lessons ("bites") of the previous version are listed as `aliases` in the new lessons,
so their URLs and learners' progress carry over.

## Working on the course

```bash
git clone https://github.com/learn-with-will/course-shell.git ../course-shell
cd ../course-shell
npm ci
npm run dev -- ../ai-agents                  # live preview
npm run validate -- ../ai-agents --strict    # the check the deploy runs
```

After editing `revamp/outline.json`, `revamp/quiz/*.json` or `revamp/glossary/*.json`, run
`python revamp/build.py` in this folder to regenerate the generated files.

## How the code is checked

Checking this course costs nothing. No request went to a paid service.

- Every Python file in `revamp/code/` type-checks with pyright against the installed packages.
- `run_hosted.py` runs the agents through the real Gemini, OpenAI and Claude packages. A stand-in
  answers the requests and checks that the provider's own items come back unchanged and that every
  tool call gets its result.
- Replies shown in the lessons are real runs of `qwen3:8b` with Ollama, mistakes included. Where a
  stand-in was needed, the lesson says so.
- Code that would cost money (built-in web search, batches, hosted agents) was checked against the
  packages and not run. The lessons say so.
- `python revamp/sync_code.py --check` compares the code in the lessons with the tested files, and
  `python revamp/check_general.py --links` checks sources, wording and the balance between providers.
- Facts come from the providers' own documentation, the MCP specification, OWASP and the papers. See
  `prompts/ai-agents-authoring-prompt.md`.
