# AI Agents Learn: Authoring Contract (guided format)

Every lesson and quiz question in this course follows this contract. Facts were checked on
**2026-12-08** against platform.claude.com, code.claude.com, modelcontextprotocol.io, Anthropic's
engineering posts, OWASP and the papers, and the code against **anthropic 2.18.0**, **mcp 2.3.0**,
**claude-agent-sdk 0.2.190**, **fastembed 0.9.1** (`BAAI/bge-small-en-v1.5`) and
**opentelemetry-sdk 1.46.1** on CPython 3.14.10 (pyright target 3.10). Re-check a fact before editing
a lesson that states it, and update the date here.

## Audience and format

- Beginners who can read a little Python. Every term is explained the first time it appears; a term
  taught later gets a pointer to its lesson.
- Guided format of the shared course shell: `content/topics.json` (chapters with `track`), one
  Markdown file per lesson, `content/glossary.json`, `quiz/questions.json` (at least 8 per chapter),
  `content/legacy.json` (the 24 lessons of the old React app).
- **Generated files** come from `revamp/outline.json`, `revamp/quiz/<chapter>.json` and
  `revamp/glossary/<chapter>.json`; run `python revamp/build.py` after editing them. The 96 old bite
  slugs are `aliases` in front matter (8 lessons keep a bite's slug) and must match the outline.
- Front matter: `slug`, `title` (a noun), `topic`, `kind` (`concept`, `task`, `build`,
  `troubleshoot`), `summary` and `goal` (≤160 chars), `requires` (≤4), `api` (≤3 items, ≤40 chars
  each), `aliases`, `tags`, `related` (≤4).
- Sections: concept = `## Why you need it` … noun headings … `## Common mistakes` … `## Recap`; task
  adds `## Try it`; build = `What you'll build / Steps / Check your work / Recap`; troubleshoot =
  `What you see / Why it happens / How to fix it / Recap`.
- Each section opens with `> **Key idea:** … **bold word** …`; myths as `> **You might think:**` /
  `> **Actually:**`; close with "**You now know …** Next, lesson X …".
- Code blocks ≤25 lines, first line the file (`# cafe/assistant.py (part 1 of 2)`). Default model
  `claude-opus-5-5`; cheaper models only where the lesson is about choosing them.
- At 375 px: tables of ≤3 short columns; long inline code goes in a code block; sequence diagrams
  start with `@steps` and have ≤3 actors; flow diagrams are acyclic.
- Prices only in chapter 19, with the date and the pricing page. No numbers without a source.

## Running example

**Corner Café's assistant**: the order assistant (Track 1, project 5.5: `get_menu`, `check_stock`,
`place_order` against `cafe/shop.py`), then the catering agent (Track 2, project 14.5: planner,
document search over `cafe/docs/`, structured quote, code checks, supplier draft) and the supplier
research agent (Track 3, project 21.3: web search, citations, approval gate, link check, tracing).
All code lives in `revamp/code/cafe/`, one module per lesson concept.

## Verification contract (stand-in model, no paid calls)

- Every Python file type-checks with pyright against the installed SDKs.
- Every lesson's code runs against `revamp/code/standin.py` (and `standin_async.py`,
  `standin_extra.py`, `standin_eval.py`): the real SDK, HTTP answered by a script, each request
  checked against the documented tool-use rules. The `run_*.py` files reproduce each lesson's output.
- Output shown in a lesson is real output of the café's code. Claude's words, token usage, cache hits
  and pass rates against the stand-in come from the script and are labelled so.
- Claude Agent SDK and Managed Agents code is type-checked only (running it bills an account).
- A behaviour claim needs a sentence in the docs or the source; if none is found, the lesson leaves
  it out.

## Where volatile facts live

| Fact | Lessons |
|---|---|
| Current models and IDs (Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.2); retired 3.5 models | 2.4, 2.5, 20.6 |
| No free API tier; `ant auth login` or `ANTHROPIC_API_KEY` | 2.1 |
| API version `2026-10-21` removes `temperature`, `top_p`, `top_k`; prefill rejected | 2.4, 2.5 |
| Effort defaults (`medium` on Opus 5.5 and Haiku 5.5); thinking always on for Opus 5.5 | 2.4 |
| Forced `tool_choice` fails on Opus 5.5, Sonnet 5.5, Fable 5.1/5.2 | 4.3 |
| Server tool versions (`web_search_20260318`, `web_fetch_20260318`, code execution) and charges | 4.4, 21.1 |
| Tool Runner (beta); task budgets (beta, minimum 20,000) | 5.3, 5.4 |
| Strict tools: unsupported schema keywords; tool search thresholds | 4.2, 6.1, 7.1 |
| Context editing and compaction betas; memory tool (stable) | 8.3, 9.2 |
| Embedding provider in Claude's docs (Voyage AI); fastembed model and licence | 10.2 |
| MCP spec 2026-07-28; Streamable HTTP; `MCPServer` in Python SDK 2.x; MCP connector beta | 11.1–11.3 |
| Multi-agent figures (4×, 15×, 90.2%) from Anthropic's June 2025 post; A2A v1.0 | 14.1, 14.3 |
| OWASP LLM Top 10 2026 and Agentic Top 10 2026 numbering | 15.1–15.3, 16.x |
| Agent SDK permission modes and `can_use_tool`; Managed Agents environments (beta) | 16.3, 16.4, 20.2, 20.3 |
| Demystifying evals post (9 Jan 2026); τ-bench pass^k; judge biases (Zheng et al.) | 17.1–17.4 |
| SDK OpenTelemetry spans (beta); GenAI semantic conventions (Development) | 18.1 |
| Prices, cache multipliers and minimums, batch discount (pricing page, 2026-12-08) | 19.1–19.4 |
| Server-side refusal fallbacks (beta); SDK retry defaults | 20.4 |
| Citations incompatible with structured outputs | 21.2 |
