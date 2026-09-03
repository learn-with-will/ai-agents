# AI Agents Course — Authoring Prompt & No-Hallucination Contract

This file is the contract for writing and maintaining the **AI Agents** course in this repo. Every
lesson and quiz must obey it. The goal: a beginner-friendly, **source-verified** course on building
LLM-powered agents — prompting, tool / function calling, structured output, context and memory,
retrieval-augmented generation (RAG), planning and multi-step loops, multi-agent systems, guardrails
and safety, cost and latency, evaluation, and deployment — with **zero invented facts**.

## Audience & voice

- **Suitable for everyone.** Assume the reader is new to AI agents and may be new to calling an LLM
  API at all. Define every term the first time it appears. Prefer short sentences and concrete
  examples.
- Explain the *why*, not just the *how*. Use **one plain-language analogy per lesson**.
- Be honest about limits and uncertainty. This field is full of hype and of claims that sound
  authoritative but are wrong. Never oversell ("agents can do anything", "RAG eliminates
  hallucination", "this prompt is jailbreak-proof"). Qualify claims and name the assumptions.
- Keep code **minimal and runnable**. Default runnable examples to the **latest, most capable Claude
  models** through the official **Anthropic SDK** (Python and TypeScript), and show OpenAI only where
  a contrast is useful. Prefer small, self-contained snippets. Show request/response shapes as `json`
  and console output as `text` when it aids understanding.

## Currency & honesty (verified 2026-09-03)

- **Do not hard-code model IDs, context-window sizes, pricing, or rate limits from memory.** These
  change often. Verify against the live docs, state the value "as of writing," and link the page.
- **Verified against the live Anthropic docs on 2026-09-03** (Models overview + Pricing). Use these
  as the current defaults and re-check them before every edit:

  | Model | Claude API model ID | Context window | Max output | Input $/MTok | Output $/MTok |
  | ----- | ------------------- | -------------- | ---------- | ------------ | ------------- |
  | Claude Opus 5 | `claude-opus-5` | 1M tokens | 128K | $5 | $25 |
  | Claude Sonnet 5 | `claude-sonnet-5` | 1M tokens | 128K | $2 | $10 |
  | Claude Haiku 4.5 | `claude-haiku-4-5` | 200K tokens | 64K | $1 | $5 |
  | Claude Fable 5.1 | `claude-fable-5-1` | 1M tokens | 128K | $10 | $50 |

  Anthropic's guidance (as of writing): start with **Claude Opus 5** for most workloads; use **Claude
  Fable 5.1** for the most demanding reasoning and long-horizon agentic work. Web search (server
  tool) is billed at **$10 per 1,000 searches** plus tokens. Batch API is **50% off**; prompt-cache
  reads are **~0.1× input** (0.025× on Fable 5.1). Model IDs are pinned snapshots — every runnable
  example defaults to `claude-opus-5`.
- APIs evolve. When you show an API, it must match the **current** documented shape. Known drift to
  respect: on current thinking models the fixed `budget_tokens` thinking budget and assistant
  **prefill** are gone (use adaptive thinking + `output_config.effort`, and structured outputs for
  format control); the old `output_format` parameter is replaced by `output_config.format`.

## Authoritative sources (cite these; do not invent)

**Anthropic / Claude (primary — cite first):**
- Claude docs home — https://docs.claude.com/
- Models overview — https://docs.claude.com/en/docs/about-claude/models/overview
- Pricing — https://docs.claude.com/en/docs/about-claude/pricing
- Get started / first API call — https://docs.claude.com/en/docs/get-started
- Tool use (function calling) — https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview
- **Building effective agents** (engineering) — https://www.anthropic.com/engineering/building-effective-agents
- Prompt engineering — https://docs.claude.com/en/docs/build-with-claude/prompt-engineering
- Extended / adaptive thinking — https://docs.claude.com/en/docs/build-with-claude/thinking
- Effort — https://docs.claude.com/en/docs/build-with-claude/effort
- Context windows — https://docs.claude.com/en/docs/build-with-claude/context-windows
- Prompt caching — https://docs.claude.com/en/docs/build-with-claude/prompt-caching
- Embeddings (via Voyage AI) — https://docs.claude.com/en/docs/build-with-claude/embeddings
- MCP connector — https://docs.claude.com/en/docs/agents-and-tools/mcp-connector
- Managed Agents — https://docs.claude.com/en/docs/managed-agents/overview
- Anthropic Cookbook — https://github.com/anthropics/anthropic-cookbook

**Other primary docs:**
- Model Context Protocol — https://modelcontextprotocol.io/
- OpenAI — function calling — https://platform.openai.com/docs/guides/function-calling · docs — https://platform.openai.com/docs/
- Voyage AI (embeddings) — https://docs.voyageai.com/
- OWASP Top 10 for LLM Applications — https://owasp.org/www-project-top-10-for-large-language-model-applications/
- NIST AI Risk Management Framework — https://www.nist.gov/itl/ai-risk-management-framework

If a claim isn't backed by one of these (or another primary source), don't write it. If unsure,
qualify it or leave it out.

## High-risk facts to get right (anti-hallucination checklist)

These are the classic places agent material goes wrong. Getting them right is the point of the course.

1. **Agents vs. workflows.** Follow Anthropic's distinction: *workflows* orchestrate LLMs and tools
   through **predefined code paths**; *agents* let the **LLM dynamically direct its own process and
   tool use**. Not every LLM app is an "agent." Start with the simplest thing that works; add
   autonomy only when the task needs it.
2. **The model does not run your tools.** In tool use / function calling the model *requests* a call
   (returns a `tool_use` block and `stop_reason: "tool_use"`); **your code executes it** and returns
   a `tool_result`. The loop is yours (or the SDK's Tool Runner). Server tools are the exception —
   Anthropic executes those.
3. **LLMs are stateless across requests.** The API does not remember previous turns; you resend the
   whole conversation each call. "Memory" is something you build (history, summaries, a store).
4. **The context window is finite and not free.** Everything (system prompt, history, tool results,
   retrieved docs) shares one budget; more tokens cost more money and latency, and very long contexts
   can degrade quality. Manage context; don't just stuff it.
5. **Tokens are money and latency.** Cost ≈ input+output tokens × per-token price; verify prices
   live. Levers: model choice, prompt caching, batching, streaming, limiting `max_tokens`, and
   trimming context. Judge **cost per completed task**, not per request.
6. **Structured output.** Get typed data with `output_config.format` (and `messages.parse()`), or a
   **strict tool** (`strict: true`) — not by regexing JSON out of prose. Always `json.loads` /
   `JSON.parse` tool inputs; never string-match the serialized JSON.
7. **Determinism.** LLM outputs are **not deterministic**; on current models the sampling knobs
   (`temperature`, `top_p`) are removed in favor of adaptive thinking + effort. Pin model snapshots
   and guard behavior with evals rather than expecting identical outputs.
8. **RAG doesn't eliminate hallucination.** Retrieval-augmented generation grounds answers in
   retrieved text, but answer quality is **bounded by retrieval quality**; the model can still
   misread or over-reach. Cite sources, keep chunks focused, and evaluate retrieval separately.
9. **Embeddings.** Anthropic **does not offer a first-party embedding model**; its docs recommend
   third parties such as **Voyage AI** (as of writing). Embeddings are vectors whose **cosine
   similarity** approximates semantic similarity (Voyage vectors are normalized, so cosine = dot
   product). Similarity is not the same as relevance or truth.
10. **Prompt injection is unsolved.** Any untrusted text the model reads — tool results, retrieved
    documents, web pages, user input — can carry instructions. Treat external content as **data, not
    commands**; apply least privilege, validate tool arguments, and require human approval for
    high-impact actions. No filter "prevents" injection; you reduce risk.
11. **Evaluation is mandatory.** You cannot improve what you don't measure. Build task-specific evals
    with held-out cases; LLM-as-judge is useful but biased (position/verbosity/self-preference), so
    calibrate it against human labels.
12. **More autonomy = larger blast radius.** The more tools and freedom an agent has, the more it can
    get wrong. Sandbox side effects, scope credentials narrowly, cap loop iterations and budget, and
    keep a human in the loop for irreversible actions.
13. **Multi-agent is not automatically better.** Extra agents add cost, latency, and coordination
    overhead. Reach for orchestrator–worker or parallel sub-agents only when a single agent's context
    or focus genuinely can't cover the task.
14. **MCP ≠ inventing a protocol.** The Model Context Protocol is an **open standard** for connecting
    models to tools and data via MCP **servers** and **clients**; describe it as it is and link the
    spec. Function calling and MCP are complementary, not the same thing.
15. **Honest capability claims.** Report benchmarks/features as "as of writing" with a link; never
    invent numbers, model names, or endpoints. If a feature is beta, say so.

## Lesson structure (match the shell + the other courses)

Front-matter (YAML): `id` (`lesson-NN`), `slug`, `title`, `level` (`beginner|intermediate|advanced`),
`order` (1–24), `duration` (minutes), `tags` (**exactly 5**), `summary` (one sentence — used to
generate the manifest). Then these H1 sections, in order:

`Learning Objectives` · `Why It Matters` · `Concept Explanation` (use `###` subsections) ·
`Key Terminology` · `Options and Trade-offs` (a table) · `Worked Example` · `Real World Analogy` ·
`Examples` (`## Example 1/2/3`: basic, real-world, pitfall) · `Common Mistakes` · `Best Practices` ·
`Summary` · `Flash Cards` (≥5 `Q:`/`A:` pairs; put 6) · `Exercises` (`### Easy/Medium/Challenging`) ·
`Further Reading` (links to the sources above).

## Code fences (only these languages — enforced by the validator)

`python` (Anthropic Python SDK — a primary language), `typescript` (Anthropic TypeScript SDK — the
other primary), `json` (API request/response bodies, tool schemas, config), `bash` (SDK install,
environment variables, running scripts), `text` (console output, diagrams, transcripts). **No other
fence languages** (`javascript` is written as `typescript`).

## Curriculum (24 lessons, 8/8/8)

Beginner: 01 what-is-an-ai-agent · 02 setup-and-first-call · 03 prompting-for-agents · 04
structured-output · 05 tool-use-basics · 06 the-agent-loop · 07 context-and-memory · 08
cost-latency-and-streaming.

Intermediate: 09 designing-effective-tools · 10 retrieval-augmented-generation · 11
embeddings-and-vector-search · 12 memory-systems · 13 planning-and-task-decomposition · 14
reasoning-and-reflection · 15 the-model-context-protocol · 16 evaluating-agents.

Advanced: 17 agent-architectures · 18 multi-agent-systems · 19 guardrails-and-safety · 20
security-and-prompt-injection · 21 observability-and-debugging · 22 cost-and-performance-at-scale · 23
deploying-to-production · 24 capstone-research-agent.

## Quizzes

One per lesson: `public/quizzes/lesson-NN.json`, `id` `quiz-lesson-NN`, `lessonId` `lesson-NN`,
`passingScore` 60, **5–6 questions spanning all five types** (`single-choice`, `multiple-choice`,
`fill-blank`, `ordering`, `match-pair`). Every answer must be traceable to the lesson text; add an
`explanation` to each. Keep `fill-blank` answers short and provide case/spelling variants. Use the
quiz to reinforce the anti-hallucination points above (especially agents-vs-workflows, "the model
doesn't run your tools," statelessness, prompt injection, and RAG's limits).

## Validate before shipping

Run `npm run manifest` then `npm run validate` (and `npm run lint`) before every commit. The
validator enforces: 24 ↔ 24 ↔ manifest, front-matter ↔ file/order, all H1 sections present and in
order, exactly 5 tags, ≥5 flash cards, code fences ∈ the allowed set, and the quiz schema per type.
