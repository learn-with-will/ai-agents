# AI Agents — Learning-Portal course (to be built)

This repository will host the **AI Agents** course for the
[Learning Portal](https://thachthanhthien.github.io/LearningPortal/) family of self-paced, static course micro-apps.

It is currently seeded with a single build prompt. To create the course, open a Claude Code session
connected to this repo and hand it [`prompts/new-course-prompt.md`](prompts/new-course-prompt.md):
that prompt derives every detail from the topic and builds the full 24-lesson course end-to-end
(React 19 + Vite + TypeScript shell, Markdown lessons, JSON quizzes), then publishes it to GitHub Pages
at `https://learn-with-will.github.io/ai-agents/`.

> Scope: Building LLM-powered agents — prompting, tool / function calling, structured output, context & memory, retrieval-augmented generation (RAG), planning and multi-step loops, multi-agent systems, guardrails & safety, cost/latency, and evaluation. Use current, real provider APIs.
