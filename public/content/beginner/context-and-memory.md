---
id: lesson-07
slug: context-and-memory
title: "Context and Memory"
level: beginner
order: 7
duration: 18
tags:
  - context-window
  - memory
  - history
  - tokens
  - summarization
summary: "How an agent 'remembers' — the finite context window that everything shares, why a stateless model means the conversation history you resend is its only working memory, what happens to cost, latency, and quality as context grows, and the basic strategies (keep, summarize, or store externally) for managing it."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Explain the **context window** and why it's a finite, shared budget.
- Describe why history is an agent's **working memory** and where its limits lie.
- Recognize how growing context affects **cost, latency, and quality**.
- Choose a basic strategy — **keep, summarize, or store** — to manage context.

# Why It Matters

Agents that do anything interesting quickly accumulate context: a long conversation, pages of tool
results, retrieved documents. But the model can only "see" what fits in its **context window**, and
filling that window has real costs. Understanding what memory *is* for an agent — and what it isn't —
saves you from two classic failures: agents that forget what they were doing, and agents that drown in
their own history. This lesson is the foundation for RAG (Lesson 10) and memory systems (Lesson 12).

# Concept Explanation

### The context window

The **context window** is the maximum number of tokens the model can consider at once — system prompt,
full conversation, tool results, and any documents, all sharing one budget. Current top Claude models
have very large windows (on the order of 1M tokens for Opus and Sonnet, ~200K for Haiku, as of writing
— verify against the docs), but "large" is not "infinite," and, crucially, it is not free.

### The model is stateless — history is the memory

Recall from Lesson 2: the API keeps nothing between calls. So within a session, the agent's *only*
memory is the **conversation history you resend** on each request. If a fact is in that list, the model
"remembers" it; if you trimmed it out, the memory is gone. There is no hidden server-side recollection
to fall back on — memory is something *you* curate.

### What fills the window

```text
┌──────────────────── context window (one shared token budget) ────────────────────┐
│  system prompt │  conversation history  │  tool results  │  retrieved documents  │
└───────────────────────────────────────────────────────────────────────────────────┘
```

Every one of these competes for the same space. A verbose system prompt, a 40-turn chat, and three
fetched web pages can add up fast — and each token is billed and adds latency.

### When context gets big

More context is not automatically better. As the window fills:

- **Cost** rises — you pay for every input token, on every call (prompt caching helps for repeated
  prefixes; Lesson 22).
- **Latency** rises — more tokens take longer to process.
- **Quality can degrade** — with very long inputs, models can lose track of details buried in the
  middle (sometimes called "context rot" or the "lost in the middle" effect). Relevant, concise
  context usually beats a giant dump.

So the goal isn't to cram in as much as possible; it's to keep the **right** things in view.

### Short-term vs. long-term memory

- **Short-term (working) memory** = the current conversation history in the window. It's automatic but
  bounded, and it vanishes when the session ends.
- **Long-term memory** = information you persist *outside* the window (a database, a file, a vector
  store) and pull back in when relevant. This is how an agent "remembers" across sessions.

When history grows too large, you have three moves — covered in depth in Lesson 12, previewed here:
**keep** recent turns as-is, **summarize** older ones into a compact note, or **store** facts
externally and **retrieve** them on demand (that retrieval is RAG). Some APIs also offer server-side
**compaction** or **context editing** to trim automatically.

# Key Terminology

- **Context window** — the max tokens the model can consider in one request.
- **Working (short-term) memory** — the conversation history currently in the window.
- **Long-term memory** — information persisted outside the window and retrieved when needed.
- **Summarization** — replacing many old turns with a short recap to save tokens.
- **Context rot / lost-in-the-middle** — quality loss when key details are buried in very long input.
- **Compaction** — automatically condensing old context so a long conversation keeps fitting.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| History | Keep everything | Summarize/trim old turns | Keep while it's short; summarize once it's long or costly. |
| Memory span | Session-only (history) | Persistent store | Cross-session recall needs an external store; single tasks don't. |
| What to include | Everything available | Only what's relevant | Prefer concise, relevant context — it's cheaper and often higher quality. |

# Worked Example

A support chat has run 60 turns and the history is getting expensive. Instead of resending all 60:

```text
Replace turns 1–50 with a summary block:
  "Summary so far: Customer Ada (order #4471) reported a lost package. Agent confirmed it was
   lost in transit and offered a reshipment or refund. Ada is deciding."
Keep turns 51–60 verbatim (the live part of the conversation).
Send: [system] + [summary] + [recent turns] + [new user message]
```

The agent still "knows" everything important, but the request is a fraction of the tokens — cheaper,
faster, and less prone to losing the thread in a wall of text. The art is choosing *what* to keep in
full versus compress.

# Real World Analogy

The context window is a **whiteboard of fixed size**. You can write anything on it, but only so much
fits, and a cluttered board is hard to read. As it fills, you **erase and summarize** the old stuff
("decisions so far: …") to make room for the current work, and you keep important long-term facts in a
**filing cabinet** (long-term memory) that you copy back onto the board only when they're relevant. A
good agent, like a good analyst, keeps the board focused — not maximally full.

# Examples

## Example 1 — Basic: short chat, keep it all

A five-turn conversation fits comfortably. Resending the full history each call is simplest and
correct — no summarization needed.

**Why this works:** while the history is small relative to the window, keeping everything is cheap and
loses nothing.

## Example 2 — Real-world: a long-running assistant

A coding assistant works for an hour across dozens of files and tool results. It periodically
summarizes completed sub-tasks ("refactored the auth module; tests pass") and drops the raw tool
output, keeping the running context compact while preserving what matters.

**Why this works:** summarizing finished work frees the window for current work without forgetting
conclusions — the core technique for long tasks.

## Example 3 — Pitfall: stuffing the window

A developer pastes an entire 200-page manual into every request "so the model has all the context."
Calls become slow and expensive, and the model sometimes misses the one relevant paragraph buried in
page 143.

**Why this bites:** more context costs more and can *lower* quality. Retrieving the relevant section
(RAG) beats dumping the whole document.

# Common Mistakes

- **Assuming the server remembers.** It doesn't; memory is the history you resend.
- **Never trimming.** Unbounded history grows cost and latency and can hurt quality.
- **Dumping whole documents.** Prefer retrieving the relevant parts over stuffing everything in.
- **Summarizing away key facts.** A careless summary can drop the detail you needed; summarize
  deliberately.

# Best Practices

- Track your **token usage** so you know how full the window is.
- **Keep recent, summarize old**, and store durable facts in **long-term memory**.
- Include **relevant, concise** context rather than everything available.
- Use **prompt caching** for stable prefixes and consider **compaction** for very long sessions.

# Summary

- The **context window** is a finite, shared token budget for everything the model sees.
- The model is **stateless**, so the **history you resend** is its working memory.
- Growing context raises **cost and latency** and can **degrade quality** — bigger isn't better.
- Manage it by **keeping** recent turns, **summarizing** old ones, and **storing** durable facts
  externally.

# Flash Cards

Q: What is the context window?
A: The maximum number of tokens the model can consider in a single request — system prompt, conversation, tool results, and documents all share that one budget.

Q: Within a session, what serves as the agent's working memory?
A: The conversation history you resend on each call; because the API is stateless, anything not in that history is effectively forgotten.

Q: Name three costs of letting context grow very large.
A: Higher token cost, higher latency, and potential quality loss as important details get buried in the middle of long input.

Q: What are the three basic strategies for managing a growing history?
A: Keep recent turns as-is, summarize older turns into a compact recap, and store durable facts in an external long-term memory to retrieve on demand.

Q: What's the difference between short-term and long-term memory for an agent?
A: Short-term memory is the current conversation in the context window (bounded, session-only); long-term memory is information persisted outside the window and retrieved when relevant.

Q: Why is stuffing a whole document into every request often a bad idea?
A: It raises cost and latency and can reduce quality; retrieving just the relevant section (RAG) is usually cheaper and more accurate.

# Exercises

### Easy
Estimate the tokens in a conversation you've had (roughly 4 characters per token). How close would 40
such turns get to a 200K-token window? To a 1M-token window?

### Medium
Take a long transcript and write a 3-sentence summary that preserves every fact a follow-up question
might need. Then list one detail your summary dropped and whether that's safe.

### Challenging
Write a helper that, once a conversation exceeds N tokens, replaces all but the last few turns with a
model-generated summary, then continues the chat. Verify the agent can still answer a question about an
early turn, and note any facts the summary lost.

# Further Reading

- Anthropic — *Context windows*: <https://docs.claude.com/en/docs/build-with-claude/context-windows>
- Anthropic — *Pricing* (tokens and caching): <https://docs.claude.com/en/docs/about-claude/pricing>
- Anthropic — *Prompt caching*: <https://docs.claude.com/en/docs/build-with-claude/prompt-caching>
- Anthropic — *Building effective agents* (context): <https://www.anthropic.com/engineering/building-effective-agents>
