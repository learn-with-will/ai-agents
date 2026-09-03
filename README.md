# AI Agents Learning Portal

A **frontend-only** AI Agents course: read Markdown lessons, take quizzes, and track
your progress — all in the browser. No sign-up, no backend.

Live at **<https://learn-with-will.github.io/ai-agents/>**.

## What this is

The portal shell is built with React 19, Vite, TypeScript, React Router, Tailwind CSS v4,
`marked`, and PrismJS. It renders a **24-lesson curriculum** that takes you from "what is an AI
agent?" through your first API call, prompting, structured output, tool / function calling and the
agent loop, on to retrieval-augmented generation (RAG), embeddings, memory, planning, reasoning, the
Model Context Protocol, and evaluation, and finally to production topics — architecture and
multi-agent systems, guardrails and prompt-injection defense, observability, cost at scale, and
deployment — ending in an end-to-end **capstone research agent**. Runnable examples use the official
Anthropic SDK in Python and TypeScript and default to the latest, most capable Claude models. Every
lesson is written in plain, welcoming English and verified against primary provider docs (see
**Sources** below).

Progress, bookmarks, and quiz scores live in `localStorage` under `ai-agents-learning-*` keys, so
nothing leaves your machine.

## Run it locally

```bash
npm install
npm run dev        # start the dev server
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
npm run manifest   # regenerate the course manifest from lesson front-matter
npm run validate   # check lessons, quizzes, manifest, sections, and schemas
```

## How the content works

The app is **data-driven** — adding a lesson needs no code changes:

1. Write the lesson Markdown in `public/content/<level>/<slug>.md` with YAML front-matter
   (including a `summary`).
2. Add a quiz at `public/quizzes/lesson-NN.json`.
3. Run `npm run manifest` to regenerate `public/content/course-manifest.json` from the front-matter
   (the manifest is generated, so it can't drift), then `npm run validate`.

> **Code fences** must declare one of the highlighted languages: `python` and `typescript` (the
> primary languages — the Anthropic Python and TypeScript SDKs), `json` (API request/response
> bodies, tool schemas, config), `bash` (SDK install and environment setup), or `text` (console
> output, diagrams, transcripts); see `src/core/prism.ts`.

## Curriculum

**Beginner — what an agent is & your first one:** what is an AI agent? · setup & your first API
call · prompting for agents · structured output · tool use basics (function calling) · the agent
loop · context & memory · cost, latency & streaming.

**Intermediate — capable, grounded agents:** designing effective tools · retrieval-augmented
generation (RAG) · embeddings & vector search · memory systems · planning & task decomposition ·
reasoning & reflection · the Model Context Protocol (MCP) · evaluating agents.

**Advanced — agents in production:** agent architectures & workflow patterns · multi-agent systems ·
guardrails & safety · security & prompt injection · observability & debugging · cost & performance
at scale · deploying to production · capstone: a research agent.

## Accuracy: no hallucination

Every definition, default, and claim is verified against primary sources, with volatile facts
(model IDs, context windows, pricing) qualified "as of writing." The per-lesson authoring contract —
including the anti-hallucination checklist for this topic — lives in
`prompts/ai-agents-authoring-prompt.md`.

**Sources:**

- **Anthropic / Claude docs** — <https://docs.claude.com/> — the primary reference (Messages API,
  tool use, thinking, prompt caching, MCP, models & pricing).
- **Building effective agents** (Anthropic engineering) —
  <https://www.anthropic.com/engineering/building-effective-agents> — the workflow/agent patterns.
- **Model Context Protocol** — <https://modelcontextprotocol.io/> — the open standard for
  connecting agents to tools and data.
- **Anthropic Cookbook** — <https://github.com/anthropics/anthropic-cookbook> — runnable recipes.
- **OpenAI** — <https://platform.openai.com/docs/guides/function-calling> — for cross-provider
  contrast · **Voyage AI** — <https://docs.voyageai.com/> — embeddings.
- **OWASP Top 10 for LLM Applications** —
  <https://owasp.org/www-project-top-10-for-large-language-model-applications/> — security &
  prompt injection.

## Deploying

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds with
`BASE_PATH=/<repo>/` and publishes `dist/` to GitHub Pages.

---

React 19 · Vite · TypeScript · React Router · Tailwind CSS v4 · marked · PrismJS ·
localStorage.
