# AI Agents Learn

A self-paced, content-only course on building AI agents, built on the shared
[course-shell](https://github.com/learn-with-will/course-shell) in its **guided** format: three
tracks, 21 chapters and 81 lessons in a fixed order, from "what is an agent?" to a research agent
with citations, approvals, link checks, tracing and evals. One running example, Corner Café's
assistant, grows through the course. The code is Python with the official SDKs, checked against
**anthropic 2.18.0**, **mcp 2.3.0** and **claude-agent-sdk 0.2.190**.

**Live:** <https://learn-with-will.github.io/ai-agents/>

## Tracks

| Track | Chapters | Lessons |
|---|---|---|
| Agent foundations (beginner) | 1–5: AI agents, the Claude API, prompts, tools, the agent loop | 19 |
| Building capable agents (intermediate) | 6–14: tool design, structured outputs, context, memory, retrieval, MCP, planning, workflows, multi-agent systems | 33 |
| Agents in production (advanced) | 15–21: prompt injection, guardrails, evals, observability, cost and speed, deployment, research agents | 29 |

Each track ends with a project: the café's order assistant in the terminal (5.5), a catering agent
that plans, reads the café's documents and returns a validated quote (14.5), and a supplier research
agent with citations and an approval gate (21.3). Project 17.5 builds an eval suite for the order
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
revamp/code/                   the café's code from the lessons, the stand-in model and the runners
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

No request in this course's checks went to the Claude API, so checking it cost nothing:

- Every Python file in `revamp/code/` type-checks with pyright (target Python 3.10) against the
  installed SDKs.
- Every lesson's code runs against a **stand-in model**: the real `anthropic` SDK with its HTTP
  answered by a script, which also checks each request against the documented tool-use rules. The
  café's tools, limits, error paths, retrieval (a local open-source embedding model), MCP server,
  traces, evals and guardrails produce real output. Claude's own words in the lessons are labelled
  as scripted or as one possible reply.
- Code that would bill an account (Claude Agent SDK, Managed Agents) is type-checked only, and the
  lessons say so.
- Facts come from platform.claude.com, code.claude.com, modelcontextprotocol.io, Anthropic's
  engineering posts, OWASP and the papers themselves; prices appear only in chapter 19, with their
  date. See `prompts/ai-agents-authoring-prompt.md`.
