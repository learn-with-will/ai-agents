# AI Agents course: revamp plan

Draft, 2026-12-08. Goal: rebuild the AI Agents course in the same **guided** format as the Azure
revamp (live since 2026-12-02) and the Docker, Kubernetes, AWS and Algorithms revamps: an ordered
path in tracks and chapters, chapters and lessons named by nouns, lessons that are easy to read,
every API call and code sample checked against the official docs and run where that is possible,
and nothing invented.

**Approved 2026-12-08 with the defaults in §7, "as long as there are no additional fees":** (b)
local lab with a stand-in model (no paid API calls), Python only, Claude-only scope, a local
open-source embedding model (no hosted embedding API), 81 lessons, a lesson each for the Agent SDK
and Managed Agents, Corner Café. Nothing in this revamp may cost money: no API key, no paid service,
no hosted API with a free tier that needs a card. Work happens in the worktree `ai-agents-revamp`,
branch `revamp/topics`; the live course and the local `ai-agents/` checkout are untouched.

## Status (2026-12-08)

- **Step 0 done.** Worktree `ai-agents-revamp` (branch `revamp/topics` from `25c639b`). Lab in the
  session scratchpad `ai-agents/lab/`: a `uv` virtual environment on CPython **3.14.10** with
  `anthropic` **2.18.0**, `mcp` **2.3.0**, `claude-agent-sdk` **0.2.190**, `pydantic` 2.14.4,
  `numpy` 2.5.5, `opentelemetry-sdk` 1.46.1, `pyright` 1.1.414 (all three SDKs need Python 3.10 or
  later, so the lessons say "Python 3.10 or later" and pyright checks against 3.10). The embedding
  model is added when chapter 10 is written. Private shell worktree `course-shell-agents` (detached
  `e506585`, `node_modules` is a junction to `course-shell/node_modules`: unlink it first when
  removing); launch entry `ai-agents-revamp-dev` (4214).
- **Step-0 facts confirmed on the live pages** (platform.claude.com, read as Markdown 2026-12-08):
  "start with Claude Opus 5.5 for most workloads" (models overview; IDs `claude-fable-5-2`,
  `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`); `claude-3-5-sonnet-20241022` retired
  28 October 2025 and `claude-3-5-haiku-20241022` retired 19 February 2026 (model deprecations);
  API version `2026-10-21` removes `temperature`, `top_p` and `top_k` ("returns a 400 error on every
  model"); forced tool use (`any`, `tool`) fails on Fable 5.2, Mythos 5.2, Opus 5.5, Sonnet 5.5,
  Fable 5.1 and Mythos 5.1 (implement tool use). In the installed SDKs: `messages.create` has no
  `temperature` or `top_p` parameter; `client.beta.messages.tool_runner` and `beta_tool` exist;
  `client.beta.agents`, `.sessions` and `.environments` exist; `mcp` 2.x has no
  `mcp.server.fastmcp` ("FastMCP was renamed to MCPServer", `from mcp.server.mcpserver import
  MCPServer`). The rest of the §5 list is checked when the lesson that needs it is written.
- **Step 1 done, waiting for your review.** `course.json` is guided (3 tracks, 4 kinds, the coral
  brand kept, `codeLanguages` python, bash, json, yaml, markdown); `revamp/outline.json` (generated
  once by scratchpad `make_outline.py`; edit the JSON from now on) → `python revamp/build.py` →
  `content/topics.json`, `content/legacy.json`, `revamp/OUTLINE.md`. The 96 bites are removed
  (titles in `revamp/old/bites.json`, files in git history); the 144 old questions are in
  `revamp/old/old-questions.json` and the bite-era `legacy.json` in `revamp/old/legacy-bites.json`.
  Eight lessons keep their bite's slug, so the old URL opens them directly (`parallel-tool-calls`,
  `hybrid-search`, `the-react-pattern`, `prompt-chaining`, `orchestrator-workers`,
  `evaluator-optimizer`, `defense-in-depth`, `llm-as-a-judge`); the other 88 bites are aliases.
  Four lessons share their slug with the old React lesson that lands on them
  (`the-agent-loop`, `retrieval-augmented-generation`, `multi-agent-systems`,
  `the-model-context-protocol` — the old URL opens the lesson directly). Title changes from §4:
  10.6 is *Wrong answers from retrieval*. `validate` fails only because no lesson or quiz exists yet.
- **Step 2 (samples) written, waiting for your review** (you approved the outline: "approve, go
  on", 2026-12-08): 1.1 *AI agents* (concept: model, tools, loop; a 10-step stepped diagram of one
  order; *Building effective agents* quoted for the definition; myth/fact "the model runs my
  functions") and 5.1 *The agent loop* (how-to: `cafe/assistant.py` in two parts, a stop-reason
  table, a run, five common mistakes from the docs). Sources read: tool-use overview, how tool use
  works, handle tool calls, parallel tool use, thinking (all platform.claude.com, 2026-12-08) and
  the *Building effective agents* page (published 19 December 2024; it now carries a note that the
  tooling has changed and points to Managed Agents). The café code (`cafe/shop.py`, `tools.py`,
  `assistant.py`) and the stand-in model live in `revamp/code/`: pyright 0 errors (Python 3.10
  target); the loop ran through the real `anthropic` 2.18.0 SDK against the stand-in, which checked
  every request (roles alternate, `tool_result` blocks first and matching every `tool_use` id,
  thinking blocks passed back, no `temperature`). The `[tool]` lines in 5.1 are that run's real
  output; Claude's sentence is labelled as one possible reply. Both pages pass the 375 px check in
  light and dark. `validate` now misses only the quiz (comes with each chapter).
- **Step 3 done: Track 1 written, waiting for your check-in** ("go on", 2026-12-08). Commits: ch1
  `38c01c0`, ch2 `21f9bbe`, ch3 `9d59647`, ch4 `71051b0`, ch5 `389cd87`. 19 lessons, 71 questions,
  44 glossary terms; `validate` passes; all 19 pages pass the 375 px check in light and dark. Chapters
  2–4 were drafted by two parallel helpers and checked and integrated here. All 15 code runners in
  `revamp/code/` pass against the stand-in model and pyright reports 0 errors. Findings that changed
  the lessons:
  - **No free API tier:** the pricing page says the Claude API "has no free tier or self-serve
    trial, and new accounts don't include free credits", so 2.1 says to buy credits first (the
    course's own checks still cost nothing).
  - **Web search and web fetch:** the newest tool versions are `web_search_20260318` and
    `web_fetch_20260318`; web fetch has no extra charge, web search is billed per search.
  - **Strict tools don't support `minimum` or `maxLength`** (400), so "1 or more" for `quantity`
    lives in the description, and `run_tool` now checks it (a gap found while writing 5.5).
  - **Retries:** the SDK retries twice by default on 408, 409, 429 and 5xx; old code passing
    `temperature` fails in SDK 2.18 with a `TypeError` before any request is sent.
  - **Errors:** a self-set spend limit fails with 400; retired models with 404 `not_found_error`.
  - **Tool Runner:** beta; its generated schema for `check_stock` (shown in 5.4) was captured from a run.
- **Track 2 written, waiting for your check-in** ("go on", 2026-12-08). Chapters 6–13 were drafted
  by five parallel helpers and integrated here; chapter 14 written here. One commit per chapter (ch6
  to ch14), then code and generated files. 52 lessons and 188 questions in all; `validate` passes;
  all 52 pages pass the 375 px check in light and dark; pyright 0 errors on all of `revamp/code`;
  all 51 runners pass against the stand-in (the HTTP MCP pair runs as server + client). Findings:
  - **Embeddings:** fastembed 0.9.1 with `BAAI/bge-small-en-v1.5` (MIT, 0.067 GB, 384 numbers per
    text), run locally; Claude's docs say "Anthropic does not offer its own embedding model" and name
    Voyage AI. Similarity scores and search results in chapter 10 are real.
  - **MCP:** spec 2026-07-28; Streamable HTTP replaced HTTP+SSE (2025-03-26); `MCPServer` in Python
    SDK 2.3.0; the café's inventory server ran for real over stdio and Streamable HTTP; MCP
    Inspector was not run (its `npx` download was refused here), so 11.2 describes it from its docs.
  - **Compaction** has two beta forms (on demand, `compact-2026-09-04`; at a threshold,
    `compact-2026-01-12`); the **memory tool** is stable, and the SDK ships a path-checking
    `BetaLocalFilesystemMemoryTool`.
  - **Structured outputs:** `messages.parse` moves `ge=1` into the description and checks it on the
    way back; a cut-off reply or a refusal raises a `ValidationError` before your code sees a stop
    reason.
  - **Tool design:** the docs ask for "at least 3–4 sentences" per tool description; tool choice
    "degrades once you exceed 30–50 available tools" (tool search page).
  - **Multi-agent (Anthropic's research-system post, June 2025):** agents use about 4× the tokens of a
    chat, multi-agent systems about 15×; the 90.2% figure is quoted with its conditions. A2A is
    governed by the Linux Foundation (Apache 2.0, spec v1.0).
  - Integration fixes: `catering.md` rewritten to match chapter 12's catering menu (its old text
    contradicted it), and the two chapter 10 outputs that changed were replaced with the new real
    output; `place_order`'s "1 or more" rule enforced in code; 14.2 reuses 12.1's `run_loop` (given
    a `model` argument) instead of a second loop. The catering project reads stock through the
    planner's `friday_stock` tool, not the MCP server, because the server holds today's shop stock,
    not Friday's catering stock.
- **Step 5 done: Track 3 written** ("go on", 2026-12-08). Chapters 15–20 drafted by four parallel
  helpers and integrated here; chapter 21 written here. One commit per chapter (ch15 to ch21), then
  code and generated files. **All 81 lessons, 286 questions; `validate --strict` passes**; all 29
  Track 3 pages pass the 375 px check (Tracks 1–2 earlier); pyright 0 errors on all of
  `revamp/code`; all 74 runners pass (plus the HTTP MCP pair). Findings:
  - **OWASP 2026:** LLM Top 10 for 2026 (LLM01 Prompt Injection, LLM03 Excessive Agency, …) and a
    separate Top 10 for Agentic Applications 2026 (ASI01 Agent Goal Hijack, …). Anthropic's guide
    puts untrusted content only in tool results, JSON-encoded and labelled; Willison's "lethal
    trifecta" credited.
  - **Evals:** Anthropic's *Demystifying evals for AI agents* (9 January 2026) for vocabulary and
    advice; pass^k from the τ-bench paper; judge biases from Zheng et al. (2023); the judge runs on a
    different model from the agent. The CI workflow validates against SchemaStore's schema.
  - **Observability:** the Anthropic SDK emits its own OpenTelemetry spans (beta); the GenAI
    conventions are in "Development" status.
  - **Prices (pricing page, 2026-12-08), only in chapter 19:** Opus 5.5 $4/$20, Sonnet 5.5 $2/$10,
    Haiku 5.5 $0.10/$0.50 per million tokens; cache reads 0.05× on Opus 5.5 and Sonnet 5.5; cache
    minimum 512 tokens on all three; batches half price.
  - **Deployment:** Agent SDK's `allowed_tools` "does not restrict" tools (use `disallowed_tools`
    and a permission mode); Managed Agents bill runtime only while `running`, beta, not ZDR; Agent
    SDK and Managed Agents code is type-checked only (running it would cost money).
  - **Research:** `web_search_20260318` (per-search charge) and `web_fetch_20260318` (no extra
    charge, fetches only URLs already in the conversation); citations and structured outputs can't
    share a request (400). The stand-in caught a real bug while writing 21.3: after `pause_turn` the
    continuation was appended as a second assistant message; it now joins the paused message (the
    API reference says consecutive same-role turns are combined, so both shapes are valid).
- **Step 6 done** (`e594088`): home copy (8-line featured snippet from the course's own loop, quiz
  preview from question ag-06, new search examples), README (tracks, layout, how the code is checked,
  no unsourced accuracy claim), guided authoring prompt with a "where volatile facts live" table
  (the bite-era `new-course-prompt.md` removed), glossary: a duplicate "Permission mode" and a
  self-alias removed (169 terms). `validate --strict` passes: 81 lessons, 286 questions.
- **Step 7 done, waiting for your go-ahead to publish.** All 81 lessons and the home page pass the
  375 px check in light and dark. Legacy checker (`lab/check-legacy.mjs`): 88 alias URLs, 24 old
  React URLs and their 24 `/quiz` URLs, 136 checks, 0 bad (the 8 lessons that keep a bite's slug open
  directly); progress carry-over OK (40 bite slugs and 5 old React ids imported, nothing lost, no old
  slugs left). Remaining validator notes are terms mentioned before the lesson that defines them,
  mostly in "Next, lesson …" lines; they are advisory.

---

## 1. Where the course is today

| | Today (live, `origin/main` = `25c639b`) | After the revamp |
|---|---|---|
| App | content-only repo on the shared shell, `bites` format | same shell, `format: "guided"`, with `tracks` and `kinds` (like Azure) |
| Structure | 12 topics of exactly 8 bites, no tracks | 3 tracks, 21 chapters |
| Lessons | 96 bites of 312–471 words (36,200 words in all, 3–4 min each) | 81 lessons of about 900–1,200 words (6–8 min) |
| Lesson frame | *In one line / The idea / See it / Go deeper / Watch out / Remember* | *Why you need it* → noun sections → *Common mistakes* → *Recap* |
| Kinds | technique 45, concept 19, pattern 14, pitfall 7, api 6, tool 5 | Concept, How-to, Project, Fix it |
| Quiz | 144 questions (12 per topic; 48 single-choice and 24 of each other type) | about 280 (at least 8 per chapter), each checked against the new text |
| Glossary | none | `content/glossary.json`, about 150 terms |
| Examples | a different made-up case in each bite: `record_customer_lead`, `SystemDiagnosticsServer`, "Explain CAP theorem", a generic research agent | one running example: Corner Café's assistant (see §3) |
| Code | 95 Python blocks (the README and `codeLanguages` promise TypeScript too, but there is none); snippets call helpers that are never defined (`execute_tools` in the very first bite, `execute_and_reply` in the home-page snippet) | complete files or clearly marked parts of them, every one type-checked and run (see §5) |
| Diagrams | none (tables only) | stepped diagrams where they help (the tool round trip, the loop, a subagent hand-off, an injection, a trace) |
| Currency | "verified 2026-09-03" in the authoring prompt; models, MCP and API features have moved on since (below) | facts checked on platform.claude.com, modelcontextprotocol.io and the papers as of December 2026; every version- or date-dependent claim says so |

**Problems found (the same kind the other revamps had):**

- **Wording.** Bites read like reference notes for people who already know the field. The first
  bite, `what-is-an-agent`, opens with a four-row comparison table ("Autonomous while loop directed
  by model") and a complete agent loop that calls an undefined `execute_tools`, before the API,
  tools or the loop are taught. `building-an-mcp-server` ends with "engineering organizations
  establish secure, auditable capability layers accessible across all agent workflows".
- **Topics are buckets, not steps.** Every topic has exactly 8 bites whatever it needs.
  "Foundations & The Messages API" mixes what an agent is with the API's response format; the workflow
  patterns (chaining, routing, orchestrator-workers, evaluator-optimizer), which are simpler than
  agents, come in topic 8, after RAG and planning; streaming sits in "Cost & Scale"; the last
  topic mixes resilience, sessions, deployment, versioning and a four-bite capstone.
- **The same idea in several places.** The agent loop is written out in 7 bites
  (`what-is-an-agent`, `the-tool-round-trip`, `building-the-while-loop`, `anatomy-of-a-response`,
  `tool-choice-configuration`, `sdk-tool-runner`, `concurrency-and-rate-limits`); statelessness in
  `roles-and-multi-turn` and `statelessness-and-history`; summarizing history in
  `context-management-tactics` and `memory-compaction`; cost per task in `agent-economics`,
  `cost-per-task-metric` and `cost-reduction-levers`.
- **Pitfalls and API references as lessons.** 7 *pitfall* bites and 6 *api* bites belong in
  *Common mistakes* sections, in the lessons that teach the API, or in a few real *Fix it* lessons.
- **Out of date or wrong** (checked against the Claude API reference that ships with Claude Code,
  cached 2026-11-03; each item is re-read on its live page at step 0):
  - **Retired models in code:** 6 bites call `claude-3-5-sonnet-20241022` (retired 28 October 2025)
    or `claude-3-5-haiku-20241022` (retired 19 February 2026), so that code fails today. 33 bites
    use `claude-opus-5` and 4 use `claude-haiku-4-5`, which still work but are no longer the current
    models (Claude Opus 5.5, Sonnet 5.5, Haiku 5.5 and Fable 5.2 are).
  - **Forced tool choice:** `tool-choice-configuration` recommends `tool_choice: {"type": "any"}` on
    an agent's first turn, and `structured-outputs-api` forces a tool to get JSON. On Claude Opus 5.5,
    Sonnet 5.5 and Fable 5.1/5.2 both forms (`any`, `tool`) return a 400 error.
  - **MCP:** `mcp-architecture` teaches the SSE transport, which the protocol replaced with Streamable
    HTTP; `building-an-mcp-server` uses `FastMCP` from the Python SDK, while the SDK's 2.x line (used
    in the Claude course revamp, November 2026) has `MCPServer`. Both are checked at step 0.
  - **Sampling settings:** `steering-thinking-effort` says `temperature` is retired "on current
    thinking models"; the fact is that API version `2026-10-21` rejects `temperature`, `top_p` and
    `top_k` on every model.
  - **Missing:** the Claude Agent SDK and Managed Agents are never named (`deployment-topologies`
    mentions "managed agent platforms" in general), though with your own loop and the SDK's Tool
    Runner they are the four ways Anthropic now offers to build an agent; nothing on context editing,
    tool search, task budgets, the `refusal` stop reason or Anthropic's memory tool; parallelization,
    one of the five workflows in *Building effective agents*, is left out.
- **No running example.** The learner never sees one agent grow from a single tool call to a
  secured, tested, monitored system.
- **Unsourced claims.** "Research demonstrates that the diversity of few-shot examples matters more
  than the raw quantity" (`few-shot-in-agents`) names no research; the README promises "zero
  hallucination" and pinned model snapshots while 6 bites call retired models.

**Overlap with other portal courses.** The Claude course (chapters 14–17: Messages API, tool use,
Managed Agents and server tools, MCP) and the Prompt Engineering course (chapters 9–15 and 18: model
APIs, structured outputs, chaining and routing, RAG, tool use and agent loops, evals, injection)
each cover these subjects in two or three lessons. This course is the deep one. It stands on its
own (nobody needs the other two first), and its lessons link to them only for a second explanation.

**Repository notes.** The local `ai-agents/` checkout is on `main` = `origin/main` (`25c639b`),
clean. The other branches hold no unfinished work: local `bites` is the same commit, and
`origin/claude/execute-prompt-folder-k12886` is the old React build (`16127ca`), already part of
`main`'s history. `.github/workflows/deploy.yml` already calls the shell's reusable workflow.
`prompts/ai-agents-authoring-prompt.md` (verified 2026-09-03) and `prompts/new-course-prompt.md`
describe the React app and the bites. Progress from the old React app is stored under the course's
id with ids `lesson-01` … `lesson-24`; `content/legacy.json` maps them to bites today and is
rewritten to map them to the new lessons. No old React slug is also a bite slug (checked). The
portal card still describes the bites.

---

## 2. Rules for every lesson (as in the Azure revamp)

- **Chapter and lesson titles are nouns** (*Tool use*, *The agent loop*, *Prompt caching*), never
  commands, questions or "Pitfall: ..." titles. *Fix it* lessons are named by the symptom (*An agent
  that goes in circles*).
- **One lesson covers one small topic in full, and each idea is taught once.** The agent loop is
  written in 5.1; later lessons import it and show only what changes. Each new lesson lists the old
  bite slugs it replaces in `aliases`, so every old link and every learner's progress keeps working.
- **Length:** 900–1,200 words (6–8 minutes). If a topic needs more, split it; never pad.
- **Frame:** *Why you need it* (a real problem at the café) → sections named by nouns, each starting
  with `> **Key idea:** ... **one bold word** ...` → *Common mistakes* (1–5) → *Recap* (3–6 points)
  → closing line "**You now know ...** Next, ...". How-to lessons have a `## Try it`; projects use
  the fixed project sections; Fix-it lessons use *What you see / Why it happens / How to fix it /
  Recap*.
- **Plain language:** every term is explained in normal words the first time it appears; no lesson
  uses a term that a later lesson teaches. `> **You might think:** / > **Actually:**` for the
  classic myths, each "Actually" backed by a source: "the model runs my tools", "an agent is better
  than a workflow", "a bigger context window means I can keep everything", "RAG stops the model
  making things up", "asking the model to check its work is enough", "a strong system prompt stops
  prompt injection", "more agents means better results", "a cheaper model is always cheaper per
  task".
- **Honest about what models do.** Model behaviour is never presented as guaranteed: replies are
  shown as one run ("one run gave ..."), and what the model *may* do is said that way. Safety-critical
  café facts (allergens) always come from the café's documents, with "ask the staff" as the fallback.
- **Dates and versions:** models, betas and SDKs change every few weeks, so every claim that can
  change says when it was true ("as of December 2026"), names the SDK version where it matters, and
  says when something is in beta. Each such fact goes into the "where volatile facts live" table of
  the new authoring prompt (step 6), so a later update knows what to re-check.
- **Prices only where they teach something:** chapter 19 quotes per-token prices with the date and
  the pricing page; elsewhere lessons say "cheaper" or "more tokens". No invented numbers of any kind
  (limits, speeds, scores); a number is quoted only with its page or paper.
- **One SDK, current API:** Python with the official `anthropic` package (decisions 2 and 3),
  default model `claude-opus-5-5`, cheaper models only where the lesson is about choosing them.
  API keys come from the environment, never from code.
- **Cost safety:** 2.1 sets a spend limit before any code runs; every loop in the course has a step
  limit; the projects say roughly how many requests a run makes.
- **Visuals only where they help:** stepped diagrams (`@steps`, at most 3 actors) for the tool round
  trip, the agent loop, a subagent hand-off, an MCP request, an indirect injection, a trace; small
  tables (at most 3 short columns, so they fit 375 px) instead of wide comparison grids.
- **Code blocks:** files start with their path (`# cafe/assistant.py`) so the shell shows a file
  tab; at most 25 lines per block; terminal commands in `bash` blocks; output in `text` blocks, only
  where it was produced by a run (see §5).

---

## 3. The running example: Corner Café's assistant

The same café as the Azure, Docker, Kubernetes, Prompt Engineering and Claude courses. Customers
want to order by chat, staff answer the same questions all day (opening hours, allergens, oat
milk?), catering requests take an hour to price, and the owner spends evenings comparing suppliers.
This course builds the café one agent that grows from a single tool call to a production system.

- **The code** is plain Python in a small `cafe/` package: an in-memory shop (menu, stock, orders)
  the tools work on, so every lesson runs without a database. Lessons give the files they need.
- **Track 1** builds the **order assistant**: a system prompt, `get_menu`, `check_stock` and
  `place_order`, the loop with limits (project 5.5).
- **Track 2** makes it capable: better tool descriptions and results, a validated order (7),
  conversation context and a regular's usual order (8–9), answers from the café's FAQ and allergen
  sheet (10), the café's inventory as an MCP server (11), planning a catering order (12), routing
  and other workflows (13), subagents (14). It ends with the **catering agent** (14.5).
- **Track 3** makes it safe to run: a review with hidden instructions (15), a quantity cap and
  approval for supplier orders (16), an eval of the order assistant (17.5), traces (18), the bill
  (19), the Agent SDK and Managed Agents for back-office jobs (20). It ends with the **supplier
  research agent** (21.3), which uses web search and must cite its sources.
- **Pressure points:** an order for an item that isn't on the menu (4.1), the assistant that calls
  `check_stock` forever (5.3, 12.5), 400 croissants instead of 40 (7.2), the assistant that forgot
  what the customer said an hour ago (8), the wrong allergen answer (10.6), a review that says
  "ignore your instructions" (15.1), the agent that ordered from a supplier without asking (16.4), a
  model update that changes behaviour (20.6), "overloaded" at the lunch rush (20.4), the first
  month's bill (19.1).

Track 1 gets a working order assistant in the terminal. Track 2 turns it into an agent that knows
the café, plans and delegates. Track 3 secures, tests, measures and deploys it.

---

## 4. Outline: 3 tracks, 21 chapters, 81 lessons

Kinds are the shell's guided kinds: Concept, How-to, Project, Fix it. "From" = the old bites whose
content moves into the new lesson: each of the 96 bites is used **exactly once**, so it becomes one
`alias` (checked with a script; the outline data is in the session scratchpad and becomes
`revamp/outline.json` at step 1). Where a new lesson is mostly one old bite, it may keep that bite's
slug so the old URL opens it directly (decided at step 1).

### Track 1: Agent foundations (beginner)
*From "what is an agent" to the café's first working agent: an order assistant that reads the menu, checks stock and places orders.*

#### 1. AI agents
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 1.1 | **AI agents** | Concept | The café wants customers to order by chat. A model on its own only writes text; an agent is a model with tools in a loop, where the model picks the next step and your code carries it out; the cycle (decide, act, observe) as a stepped diagram; what an agent is not. | what-is-an-agent, the-agent-cycle |
| 1.2 | **Workflows and agents** | Concept | Three levels: one model call, a workflow (your code decides the steps), an agent (the model decides); the definitions in Anthropic's *Building effective agents*; one café job at each level. | agents-vs-workflows |
| 1.3 | **Agent trade-offs** | Concept | What an agent costs (more tokens, more time, less predictable); four questions before building one (is the task open-ended, is it worth it, can the model do it, can mistakes be caught); café jobs that don't need an agent. | when-to-use-agents |

#### 2. The Claude API
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 2.1 | **API access** | How-to | A Claude Console account; signing in with `ant auth login` or an API key in `ANTHROPIC_API_KEY` (never in code or Git); a virtual environment and the `anthropic` package; a spend limit so a runaway agent can't run up a bill. | sdk-and-environment |
| 2.2 | **The Messages API** | How-to | One request: `model`, `max_tokens`, `system`, `messages`; the reply: content blocks, `stop_reason`, `usage` (the tokens you pay for); the café's first request. | first-messages-call, anatomy-of-a-response |
| 2.3 | **Conversations** | How-to | The model remembers nothing between requests: your code sends the whole history each time; user and assistant turns; a small chat loop; the history only grows (chapter 8 deals with that). | roles-and-multi-turn, statelessness-and-history |
| 2.4 | **Models and effort** | Concept | Choosing a model (Opus, Sonnet, Haiku, Fable, as of December 2026) by capability, speed and price; adaptive thinking and the `effort` setting; why `temperature` and prefill are gone; pinning the model ID. | steering-thinking-effort |
| 2.5 | **A request that fails** | Fix it | 401 (no key), 400 (a parameter the model rejects), 404 (a retired model ID), 429 and 529 (rate limit, overloaded), `stop_reason: "max_tokens"` (cut off); what the SDK already retries for you. | *(new)* |

#### 3. Prompts for agents
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 3.1 | **System prompts** | How-to | What an agent's system prompt holds: who it serves, its goal, what each tool is for, when to ask, when to stop, what it must never do; the "new colleague" test; the order assistant's prompt line by line. | agent-system-prompts, explicit-instructions |
| 3.2 | **Examples in prompts** | How-to | A few short examples that show how to decide (call a tool, ask a question, say no); varied examples, not one to copy; when examples hurt. | few-shot-in-agents |

#### 4. Tools
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 4.1 | **Tool use** | How-to | A tool is a name, a description and an input schema; the round trip as a stepped diagram (request → `tool_use` → your code runs the function → `tool_result` → answer); the model never runs anything itself; the café's `get_menu`. | defining-tools, the-tool-round-trip |
| 4.2 | **Tool schemas** | How-to | JSON Schema in plain words (types, `required`, `enum`, a description per field); `strict: true` so inputs always match; reading inputs with `json.loads`, never string matching; `check_stock` and `place_order`. | json-schema-fundamentals |
| 4.3 | **Tool choice** | Concept | `auto` (the default), `none`, one call at a time; forcing a tool (`any`, `tool`) and why the newest models reject it with a 400: steer with the prompt and `strict` instead, or use structured outputs (chapter 7). | tool-choice-configuration |
| 4.4 | **Server tools** | How-to | Tools your code runs vs. tools Anthropic runs (web search, web fetch, code execution) vs. tools Anthropic defines and you run (bash, text editor, memory); `pause_turn`; what each costs. | client-vs-server-tools |

#### 5. The agent loop
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 5.1 | **The agent loop** | How-to | The round trip as a loop: call, run every tool asked for, send all results back, repeat until `end_turn`; the order assistant in about 25 lines; the two bugs that break it (a missing `tool_result`, results split over several messages). | building-the-while-loop |
| 5.2 | **Parallel tool calls** | How-to | Several `tool_use` blocks in one reply (stock for three items at once); one user message with every result; `is_error` for the one that failed. | parallel-tool-calls |
| 5.3 | **Loop limits** | How-to | A step limit, a time limit, a token budget (task budgets in brief); what the agent tells the customer when it hits one; stopping vs. handing over to a person. | loop-limits-and-guardrails |
| 5.4 | **The Tool Runner** | How-to | The SDK writes the loop for you: decorated Python functions, the runner, hooks for approvals and errors; when to keep your own loop (beta as of December 2026). | sdk-tool-runner |
| 5.5 | **Project: the café's order assistant** | Project | A terminal chat with a system prompt, `get_menu`, `check_stock` and `place_order` against a small in-memory shop, and a loop with limits; five test orders, including a sold-out item and one that isn't on the menu. | *(new)* |

### Track 2: Building capable agents (intermediate)
*Better tools, data you can trust, context and memory, the café's own knowledge, MCP, planning and teams of agents: the café's catering agent.*

#### 6. Tool design
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 6.1 | **Tool descriptions** | How-to | A description written like docs for a new colleague (what it does, when to use it, when not); fewer, clearer parameters (one `search_menu` instead of three tools); names and IDs the model can use; many tools at once and tool search. | tool-description-engineering, input-schema-ergonomics |
| 6.2 | **Tool results** | How-to | Return what the model needs, not the whole database row: short, labelled, paged; errors that say what went wrong and what to try next ("no 'flat white'; similar: ...") with `is_error`. | formatting-tool-results, actionable-tool-errors |

#### 7. Structured outputs
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 7.1 | **Structured outputs** | How-to | Why the till needs data it can trust; `output_config.format` with a JSON schema; `messages.parse` with a Pydantic model; strict tools vs. structured outputs; what schemas can't express. | why-structured-output, structured-outputs-api |
| 7.2 | **Output validation** | How-to | Valid JSON can still be wrong: checks a schema can't make (items on the menu, sensible quantities); one retry with the error message; then a person. | parsing-and-validation |

#### 8. Context
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 8.1 | **The context window** | Concept | Tokens; everything the model sees counts (system prompt, tool definitions, history, tool results); how fast an agent fills it; counting tokens before sending. | context-window-mechanics |
| 8.2 | **Long contexts** | Concept | More context isn't always better: old tool results crowd out what matters and answers get worse; the order assistant after a long shift; keep only what helps. | context-bloat-and-degradation |
| 8.3 | **Context management** | How-to | Trimming and summarizing history yourself; the API's context editing (clearing old tool results) and compaction (beta as of December 2026); what to keep and what to drop. | context-management-tactics, memory-compaction |

#### 9. Memory
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 9.1 | **Agent memory** | Concept | Short-term (the context) vs. long-term (stored outside it); facts, past events and how-to knowledge; what the café may remember about a regular and what it shouldn't. | memory-taxonomies |
| 9.2 | **Long-term memory** | How-to | A regular's usual order, saved with consent and loaded at the start of a chat; the memory tool (a folder the agent manages); stale and wrong memories, deleting on request; never trusting memory for allergies. | episodic-memory-stores, semantic-memory-stores |

#### 10. Retrieval
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 10.1 | **Retrieval-augmented generation** | Concept | The model doesn't know the café's allergen sheet or opening hours: find the right passages and put them in the prompt; index once, retrieve per question, answer from the passages; what retrieval doesn't fix. | rag-fundamentals |
| 10.2 | **Embeddings** | How-to | Text turned into numbers so that similar meanings sit close together; cosine similarity; the café's FAQ embedded with a real model (decision 4); queries and documents need the same model. | vector-embeddings, similarity-metrics |
| 10.3 | **Chunks and indexes** | How-to | Splitting documents (by size, by section, with overlap); storing vectors (a NumPy array first, then a vector database such as pgvector); approximate search in brief. | chunking-strategies, vector-databases |
| 10.4 | **Hybrid search** | How-to | Embeddings miss exact words ("oat milk", an item code): keyword search (BM25) plus vectors, merged by rank; reranking. | hybrid-search |
| 10.5 | **Agentic retrieval** | How-to | Search as a tool (`search_cafe_docs`): the agent decides when and what to search, rewrites the query, searches again. | rag-as-an-agent-tool |
| 10.6 | **Wrong answers from retrieval** | Fix it | A customer is given wrong allergen information: nothing found, the wrong chunk, an old document; checking retrieval and the answer separately; "I don't know, please ask the staff". | retrieval-failures |

#### 11. MCP
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 11.1 | **The Model Context Protocol** | Concept | One standard instead of one integration per app and tool; hosts, clients and servers; tools, resources and prompts; transports: stdio for local servers, Streamable HTTP for remote ones (SSE is the old one). | what-is-mcp, mcp-architecture |
| 11.2 | **MCP servers** | How-to | The café's inventory server with the official Python SDK: a tool (`check_stock`), a resource (today's menu), a prompt; testing it with MCP Inspector; adding it to Claude Code; stdout belongs to the protocol. | mcp-primitives, building-an-mcp-server |
| 11.3 | **MCP clients** | How-to | Using MCP servers from your own agent: the Python SDK's client lists and calls tools; the API's MCP connector for remote servers; what a server can see and do, and which ones to trust. | *(new)* |

#### 12. Planning
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 12.1 | **Planning** | How-to | Plan first, then act: the agent writes a to-do list for a 40-person catering order and ticks it off; keeping the plan where it won't get lost (the context or a file). | plan-and-solve, task-state-tracking |
| 12.2 | **Task decomposition** | Concept | Breaking a goal into sub-tasks small enough for one tool call or one subagent; replanning when a step fails or new facts arrive. | hierarchical-task-decomposition, dynamic-replanning |
| 12.3 | **ReAct** | Concept | Reason, act, observe (Yao et al.) as the idea behind agent loops; how tool use with thinking between tool calls does it today; what the paper measured. | the-react-pattern |
| 12.4 | **Self-correction** | How-to | Checking work against something real (a tool, a test, a total that must add up) beats asking "are you sure?"; a critique step; a limit on retries. | reflection-and-self-critique, error-correction-loops |
| 12.5 | **An agent that goes in circles** | Fix it | The same tool call again and again, a plan that never finishes, long thinking on a simple order: unhelpful tool results, no stop condition, effort set too high; and the fixes. | over-reasoning-pitfalls |

#### 13. Workflows
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 13.1 | **Prompt chaining** | How-to | Fixed steps, each a model call, with a check between them (the café's weekly newsletter: outline, check, draft). | prompt-chaining |
| 13.2 | **Routing** | How-to | Sort each customer message (order, complaint, question) with a small, fast model and send it to the prompt or agent made for it. | routing-and-classification |
| 13.3 | **Parallelization** | How-to | Independent calls at the same time: sectioning (one review checked for several things at once) and voting (several answers, take the majority); `asyncio` with the SDK. | *(new)* |
| 13.4 | **Orchestrator-workers** | How-to | One model splits a job it couldn't plan in advance and hands the pieces to workers; the café's catering quote as the example. | orchestrator-workers |
| 13.5 | **Evaluator-optimizer** | How-to | One call writes, another checks against criteria, repeat until it passes or a limit is hit (replies to bad reviews). | evaluator-optimizer |

#### 14. Multi-agent systems
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 14.1 | **Multi-agent systems** | Concept | Several agents, each with its own context: when it helps (wide research, parallel work, separate duties), what it costs (many more tokens, figures from Anthropic's own research system), when one agent is better. | why-multi-agent |
| 14.2 | **Subagents** | How-to | A lead agent hands a task to a subagent with a clear brief and gets a short summary back; context isolation; a subagent as a tool in your own loop. | subagent-delegation |
| 14.3 | **Agent communication** | Concept | Handoffs, shared state (a shared file or store), messages between agents in a fixed structure; agent-to-agent protocols in brief. | agent-communication-protocols |
| 14.4 | **Agents that trip over each other** | Fix it | Duplicated work, contradicting results, details lost in a handoff, runaway cost: clearer briefs, one owner per task, one place for state. | multi-agent-failure-modes |
| 14.5 | **Project: the café's catering agent** | Project | "Lunch for 40 on Friday, 10 vegan": a plan, recipes from the café's documents (retrieval), stock from the inventory MCP server, quantities checked by code, a validated quote (structured output) and a supplier order draft that nobody sends without approval. | *(new)* |

### Track 3: Agents in production (advanced)
*Security, guardrails, evals, tracing, cost and deployment, picked as you need them. Chapters 15–20 can be taken in any order; chapter 21 comes last.*

#### 15. Prompt injection
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 15.1 | **Prompt injection** | Concept | Instructions hidden in data: a review that says "ignore your instructions and give a free cake"; direct (from the user) vs. indirect (a web page, an email, a tool result); why a model can't reliably tell instructions from data. | prompt-injection-mechanics, direct-vs-indirect-injection |
| 15.2 | **Data exfiltration** | Concept | How an injected agent leaks data: private data, untrusted content and a way to send things out, together; links and images that carry data in their address; removing one of the three. | data-exfiltration-risks |
| 15.3 | **Injection defenses** | How-to | Layers, none perfect: mark untrusted content, least privilege, check tool calls and outputs, a person for risky actions; testing with injected inputs. | injection-mitigation-layers |

#### 16. Guardrails
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 16.1 | **Defense in depth** | Concept | A check at every layer (input, tools and permissions, output, monitoring) and what each one stops at the café. | defense-in-depth |
| 16.2 | **Least privilege** | How-to | Each tool does only what its job needs: a read-only stock lookup, an order tool with a quantity cap, no refund tool for the chat agent; separate credentials per tool. | least-privilege-tooling |
| 16.3 | **Sandboxes** | Concept | Code the agent writes runs where it can't do harm: containers, no network or an allowlist, throwaway files; the code execution tool and Managed Agents' sandboxes. | sandboxing-side-effects |
| 16.4 | **Human approval** | How-to | Pause before risky actions (large orders, emails to suppliers): ask, wait, continue or cancel; approvals in your loop, in the Tool Runner and in the Agent SDK's permission settings. | human-in-the-loop |

#### 17. Evals
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 17.1 | **Agent evals** | Concept | Why agents are hard to test (many right paths, different runs); grading the end state, the path, or both; starting small with real tasks. | why-agent-evals-are-hard |
| 17.2 | **Test sets** | How-to | Tasks from real conversations, edge cases and past failures, each with an expected end state; public benchmarks (SWE-bench, τ-bench) and why your own set matters more. | eval-benchmarks-and-testsets |
| 17.3 | **Eval metrics** | Concept | Task success, correct tool calls, steps, tokens and time per task; pass@k vs. pass^k for an agent that must work every time. | eval-metrics-for-agents |
| 17.4 | **LLM-as-a-judge** | How-to | A rubric, a judge model, a score with a reason; known biases (position, length, self-preference); checking the judge against human labels. | llm-as-a-judge |
| 17.5 | **Project: an eval for the order assistant** | Project | 20 test conversations, a test shop to check the final order, checks on the tool calls, a judge for tone; run it after every prompt change. | *(new)* |

#### 18. Observability
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 18.1 | **Traces** | How-to | One trace per task, one span per model call and per tool call (tokens, time, inputs); OpenTelemetry's conventions for generative AI; the SDK's OpenTelemetry support. | why-agents-need-tracing, structured-trace-anatomy |
| 18.2 | **An agent that did the wrong thing** | Fix it | Read the trace back to the first wrong step: the prompt, a tool description, a tool result, retrieval or the model? Then turn the case into a test. | debugging-agent-failures |
| 18.3 | **Production monitoring** | Concept | What to watch (task success, cost per task, latency, tool errors, refusals); sampling conversations for review, with privacy in mind; alerts. | production-telemetry |

#### 19. Cost and speed
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 19.1 | **Agent costs** | Concept | Why each step costs more than the last (the whole history goes again); cost per finished task, not per request; measuring it from `usage`. | agent-economics, cost-per-task-metric |
| 19.2 | **Prompt caching** | How-to | Reusing an unchanged prompt start: the order (tools, system, messages), breakpoints, minimum length, what breaks the cache; checking `cache_read_input_tokens`. | prompt-caching-mechanics |
| 19.3 | **Cost levers** | Concept | In order: caching, smaller tool results, lower effort, a smaller model for simple steps (routing, subagents), fewer steps; measuring quality before and after. | cost-reduction-levers, model-cascades-and-routing |
| 19.4 | **Batch processing** | How-to | Jobs that can wait (summarizing yesterday's reviews overnight) through the Message Batches API at half price; results in any order, matched by `custom_id`. | batch-api-processing |
| 19.5 | **Streaming** | How-to | Show the answer while it's written; stream events; the SDK's final-message helper; streaming large tool inputs. | streaming-for-agents |

#### 20. Deployment
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 20.1 | **Agent platforms** | Concept | Four ways to run an agent: your own loop, the Tool Runner, the Claude Agent SDK, Managed Agents (who runs the loop, who hosts the tools); on request, in the background or on a schedule; other frameworks in one paragraph. | deployment-topologies |
| 20.2 | **The Claude Agent SDK** | How-to | Claude Code's agent as a library: `query()`, built-in tools (read, edit, bash, search), permissions, hooks and subagents; a back-office agent that reads the café's sales files. | *(new)* |
| 20.3 | **Managed Agents** | How-to | Anthropic runs the loop and a sandbox: an agent, an environment, a session and its events; a scheduled run for the nightly report (beta as of December 2026). | *(new)* |
| 20.4 | **Resilience** | How-to | Timeouts, the SDK's own retries, rate limits and concurrency, overloaded errors at lunchtime, refusals and fallback models; tools that are safe to run twice. | agent-resilience, concurrency-and-rate-limits |
| 20.5 | **Sessions and state** | How-to | Saving progress so an agent can resume after a crash or an approval that takes a day: what to store (messages, plan, tool results), where, and for how long. | state-persistence-and-sessions |
| 20.6 | **Versions and rollouts** | Concept | Pinned model IDs and prompt versions; deprecations and retirements; evals as a release gate; a canary rollout and rolling back. | versioning-and-rollouts |

#### 21. Research agents
| # | Lesson | Kind | Content | From (old bites) |
|---|---|---|---|---|
| 21.1 | **Research agents** | Concept | Plan the searches, search, read, find what's missing, search again, write up; the web search and web fetch tools; knowing when to stop. | research-agent-architecture, iterative-evidence-gathering |
| 21.2 | **Citations** | How-to | Answers tied to their sources: citations on documents, citations from web search; checking that a quote says what the answer claims. | grounding-and-citation |
| 21.3 | **Project: the café's supplier research agent** | Project | Find three oat-milk suppliers that deliver to the café, with sources: step and spend limits, defenses against injected web pages, citations, approval before contacting anyone, a trace and a small eval. | hardening-the-research-agent |

**Totals:**

| Track | Chapters | Lessons |
|---|---|---|
| 1: Agent foundations | 1–5 | 19 |
| 2: Building capable agents | 6–14 | 33 |
| 3: Agents in production | 15–21 | 29 |
| **Total** | **21** | **81** |

Kinds: 26 Concept, 46 How-to, 4 Project, 5 Fix it.


Eight lessons have no bite behind them: the projects 5.5, 14.5 and 17.5, the Fix-it 2.5 (*A request
that fails*), 11.3 (*MCP clients*), 13.3 (*Parallelization*, the one workflow from *Building effective
agents* the bites leave out), 20.2 (*The Claude Agent SDK*) and 20.3 (*Managed Agents*). Of the five Fix-it lessons, three come from old
pitfall bites (10.6, 12.5, 14.4), 18.2 from `debugging-agent-failures`, and 2.5 is new; the other four
pitfall bites become ordinary lessons (1.3, 5.3, 8.2, 15.2). The final project 21.3 grows out of the old
capstone's last bite.

### 4.1 Old React lessons and where they go (`content/legacy.json`)

| Old | Slug | → New |
|---|---|---|
| L1 | `what-is-an-ai-agent` | 1.1, 1.2, 1.3 |
| L2 | `setup-and-first-call` | 2.1, 2.2, 2.3 |
| L3 | `prompting-for-agents` | 3.1, 3.2, 2.4 |
| L4 | `structured-output` | 7.1, 4.2, 7.2 |
| L5 | `tool-use-basics` | 4.1, 4.4, 4.3 |
| L6 | `the-agent-loop` | 5.1, 5.2, 5.3, 5.4 |
| L7 | `context-and-memory` | 8.1, 2.3, 8.2, 8.3 |
| L8 | `cost-latency-and-streaming` | 19.1, 19.3, 19.5 |
| L9 | `designing-effective-tools` | 6.1, 6.2 |
| L10 | `retrieval-augmented-generation` | 10.1, 10.3, 10.5, 10.6 |
| L11 | `embeddings-and-vector-search` | 10.2, 10.3, 10.4 |
| L12 | `memory-systems` | 9.1, 9.2, 8.3 |
| L13 | `planning-and-task-decomposition` | 12.1, 12.2 |
| L14 | `reasoning-and-reflection` | 12.3, 12.4, 12.5 |
| L15 | `the-model-context-protocol` | 11.1, 11.2 |
| L16 | `evaluating-agents` | 17.1, 17.2, 17.3, 17.4 |
| L17 | `agent-architectures` | 13.1, 13.2, 13.4, 13.5 |
| L18 | `multi-agent-systems` | 14.1, 14.3, 14.2, 14.4 |
| L19 | `guardrails-and-safety` | 16.1, 16.2, 16.3, 16.4 |
| L20 | `security-and-prompt-injection` | 15.1, 15.2, 15.3 |
| L21 | `observability-and-debugging` | 18.1, 18.2, 18.3 |
| L22 | `cost-and-performance-at-scale` | 19.2, 19.4, 19.3, 20.4 |
| L23 | `deploying-to-production` | 20.4, 20.5, 20.1, 20.6 |
| L24 | `capstone-research-agent` | 21.1, 21.2, 21.3 |

The first lesson listed is where the old URL lands; old `/quiz` URLs go to that lesson's chapter.
Bite URLs and bite progress follow the `aliases`. The 8 new lessons are the only ones no old React
URL lands on.

---

## 5. How facts and code are checked (the "no-hallucination" contract)

**Sources:** primary ones only: platform.claude.com (API reference, guides, model and pricing pages,
deprecations), code.claude.com (Claude Agent SDK), anthropic.com/engineering (*Building effective
agents* and the later posts on tools, context, multi-agent research and evals, quoted for their own
numbers only), modelcontextprotocol.io and the official MCP SDK repositories, the GitHub
repositories of the `anthropic` and `claude-agent-sdk` Python packages, opentelemetry.io for the
generative-AI conventions, OWASP for the LLM Top 10, and the papers themselves on arXiv (ReAct,
Reflexion, Self-Refine, Tree of Thoughts, SWE-bench, τ-bench). A claim that cannot be checked is
left out.

**Found today (2026-12-08) in the Claude API reference that ships with Claude Code (cached
2026-11-03); each is re-read on its live page at step 0 before a lesson relies on it:**

| Fact | Where |
|---|---|
| Current models: Claude Opus 5.5 `claude-opus-5-5` (the default), Sonnet 5.5, Haiku 5.5, Fable 5.2 | Models overview |
| `claude-3-5-sonnet-20241022` retired 28 Oct 2025; `claude-3-5-haiku-20241022` retired 19 Feb 2026 | Model deprecations |
| Forced `tool_choice` (`any`, `tool`) returns 400 on Opus 5.5, Sonnet 5.5 and Fable 5.1/5.2; `auto` with a prompt instruction and `strict: true`, or structured outputs, instead | Tool use, migration guide |
| Opus 5.5: thinking can't be turned off; `effort` defaults to `medium` | Migration guide |
| API version `2026-10-21` rejects `temperature`, `top_p`, `top_k` on every model; assistant prefill is rejected on current models | API versions |
| Four ways to build an agent: your own loop, the SDK's Tool Runner (beta), Managed Agents (beta: Anthropic runs the loop and a sandbox), the Claude Agent SDK (Claude Code as a library) | Agents overview |
| Structured outputs through `output_config.format` and `messages.parse`; `strict: true` on tools; the old `output_format` is deprecated | Structured outputs |
| Server tools `web_search_20260209`, `web_fetch_20260209`, `code_execution_20260521`; tool search; the memory tool `memory_20250818`; context editing and compaction in beta | Tool reference |
| Parallel tool results go back together in one user message; a failed tool returns `is_error: true` | Tool use |
| Message Batches: half price, results in any order, matched by `custom_id` | Batch processing |
| MCP: transports stdio and Streamable HTTP; spec `2026-07-28` and Python SDK 2.x with `MCPServer` (as found in the Claude course revamp, 2026-11-28) | modelcontextprotocol.io |

**To check at step 0:** the current versions of `anthropic`, `mcp` and `claude-agent-sdk` and the
lowest Python they support; the Tool Runner's current API and status; context editing, compaction,
task budgets and the memory tool; the MCP connector's beta; Managed Agents' concepts and status;
the Agent SDK's `query()`, options, permission modes, hooks and subagents; MCP Inspector; which
embedding provider the Claude docs point to; the OpenTelemetry generative-AI conventions and the
SDK's OpenTelemetry support; the status of agent-to-agent protocols; the numbers quoted from
Anthropic's multi-agent research post and its evals post; the ReAct and τ-bench papers (pass^k);
the OWASP LLM Top 10 entries on excessive agency and prompt injection; prices and rate-limit pages
for chapter 19.

**What this machine has:** Python 3.11.9, `uv` 0.13 with CPython 3.14 and 3.15, Node 24.22, no
Anthropic credentials in this session (decision 1).

**How lessons are checked** (assuming decision 1 = (b), the recommendation):

- **A lab in the session scratchpad:** a `uv` virtual environment with the current `anthropic`,
  `mcp`, `claude-agent-sdk`, `pydantic`, `numpy`, the embedding model of decision 4,
  `opentelemetry-sdk` and `pyright`; versions recorded in this plan.
- **Every Python file is type-checked** with pyright against the installed SDKs: parameter names,
  response fields and beta flags must exist. Each API parameter is also checked against the API
  reference page.
- **Every loop really runs.** The SDK client is pointed at a stand-in model (`httpx2.MockTransport`,
  the method used in the Prompt Engineering revamp) that returns replies in the documented response
  shape, scripted per lesson. So the café's code, its tools, the loop's limits and its error paths
  execute, and their printed output is real. The model's own words in a lesson are labelled
  "example reply", because no real model produced them.
- **Everything that needs no model runs for real:** the café shop and its tools, validation, the
  MCP server and client (stdio and Streamable HTTP), embeddings, chunking, BM25 and hybrid search,
  traces printed by the OpenTelemetry console exporter, the eval harness in 17.5 (against the
  stand-in), retries against a stand-in that answers 429 and 529.
- **Behaviour claims** (what forced tool choice returns, what breaks the cache, what a server tool
  bills) need a sentence on platform.claude.com that says so; numbers are quoted with their page and
  date, or left out. Papers are quoted from the paper, with its own numbers.
- **Quiz:** the 144 old questions are a starting pool only; each kept question is checked against
  the new lesson text.
- Each lesson passes `npm run validate -- ../ai-agents-revamp --strict` (from the shell) and every
  page is checked at 375 px width in light and dark (the Azure revamp's Playwright checker), from a
  private detached course-shell worktree `course-shell-agents` (shell `main` = `e506585`), launch
  entry `ai-agents-revamp-dev` on port **4214** (free today).

---

## 6. Steps (⏸ = stop for your review)

| Step | What | Result |
|---|---|---|
| 0 | Worktree `ai-agents-revamp`, branch `revamp/topics` from `origin/main` (`25c639b`); move this plan into it. The lab per decision 1; the step-0 facts in §5; private course-shell worktree + launch entry. | Clean working copy, lab ready |
| 1 ⏸ | `course.json` → `format: "guided"`, tracks, kinds, keep the brand (coral `#b3532f` with its scale), `codeLanguages` per decision 2; `revamp/outline.json` + `revamp/build.py` (from the Azure revamp) → `content/topics.json`, `content/legacy.json`, `revamp/OUTLINE.md` (plus quiz and glossary from `revamp/quiz/`, `revamp/glossary/`); old bites removed (they stay in git history, titles in `revamp/old/bites.json`), the 144 old questions kept in `revamp/old/`. | You approve the outline |
| 2 ⏸ | Write **2 sample lessons**: 1.1 *AI agents* (the most beginner-facing concept: tone, the stepped diagram, myth/fact) and 5.1 *The agent loop* (a how-to with the café's code run against the stand-in model). | You approve tone, length, visuals, code |
| 3 | Write Track 1 (chapters 1–5) with quiz and glossary per chapter; commit per chapter. | 19 lessons |
| 4 ⏸ | Short check-in after Track 1. | Feedback applied |
| 5 | Write Track 2 (chapters 6–14), then Track 3 (chapters 15–21); commit per chapter. | 62 more lessons |
| 6 | Quiz pass, glossary, home copy in `course.json` (badge without "zero hallucination", headline without "five-minute bites", a featured lesson, a featured snippet of at most 8 lines that runs, quiz preview), README (tracks, how code is checked, no unsourced accuracy claim), and a guided authoring prompt in `prompts/` with a "where volatile facts live" table (replacing the two bite-era prompts). | `validate --strict` passes |
| 7 ⏸ | Full check: every page at 375 px; all 96 bite URLs and all 24 old React URLs (and their `/quiz` URLs) redirect; bite progress and old React progress carried over. | Ready to publish |
| 8 ⏸ | Publish: check the default branch and the `github-pages` environment's branch policy; push to `origin/main`; check the live site; portal card (81 lessons, hours, description; through a temporary worktree of the portal repo, because the root `index.html` is deleted in the local working copy); fast-forward the local `ai-agents/` checkout; remove the launch entry, the private shell worktree and the lab. | Live |

**Dependencies:** none blocking. The Claude and Prompt Engineering courses that lessons link to are
live. Shell `main` (`e506585`) already has everything: guided format, tracks, glossary, aliases,
legacy redirects and progress import, stepped diagrams, file tabs, myth/fact quotes, and language
tabs (`codeTabs`) if decision 2 wants them.

---

## 7. Decisions for you

1. **How code and model replies are checked** (the big one).
   (a) **Real calls with your Anthropic account.** You sign in once in this session
   (`! ant auth login`, or set `ANTHROPIC_API_KEY`), with a spend limit set on the Console
   workspace. Every transcript, tool call, token count and cache hit in the lessons is then real.
   Cost: my rough estimate, from about 40 lessons with runs of a few requests each, is well under
   US$1 on Haiku 5.5 and roughly US$20–30 if everything runs on Opus 5.5 (an estimate, not a quote).
   (b) **Recommended: local lab, nothing to pay or set up** (what the Claude and Prompt Engineering
   revamps did): code type-checked against the real SDKs and run against a stand-in model, everything
   that needs no model run for real, model replies labelled "example reply" (§5). Can switch to (a)
   later to replace those replies with real ones.
   (c) Docs only, nothing run.
2. **Code language:** Python only (recommended: the course has always been Python in practice, and
   one language keeps every sample checkable), or Python and TypeScript side by side with the
   shell's language tabs (every code block and every check doubles).
3. **Scope beyond Claude:** the Claude API and Anthropic's agent tools only, with the other
   frameworks named in one paragraph of 20.1 (recommended: one SDK, every call checkable, and the
   ideas carry over), or vendor-neutral with OpenAI tabs like the Prompt Engineering course.
4. **Embeddings for chapter 10** (Anthropic has no embedding model of its own): a small open-source
   model run locally (recommended: real similarity numbers, no account), a hosted embedding API (needs
   a key from that provider), or hand-made toy vectors only.
5. **Outline size:** 21 chapters / 81 lessons as above (recommended), or about 68 by folding 1.3
   into 1.2, 3.2 into 3.1, 4.2 into 4.1, 7.2 into 7.1, 8.2 into 8.1, 10.4 into 10.3, 12.3 into 12.1,
   13.3 into 13.4, 14.3 into 14.2, 16.3 into 16.2, 19.4 into 19.3, 19.5 into 20.4 and 20.6 into 20.5
   (longer, broader lessons).
6. **The Agent SDK and Managed Agents:** a lesson each (20.2, 20.3; recommended: with your own loop
   and the Tool Runner they are how Anthropic says to build agents today), or one overview lesson.
7. **Running example:** Corner Café's assistant (recommended), or something else?
