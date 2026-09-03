---
id: lesson-12
slug: memory-systems
title: "Memory Systems for Agents"
level: intermediate
order: 12
duration: 20
tags:
  - memory
  - long-term-memory
  - summarization
  - retrieval-memory
  - state
summary: "Designing memory that outlives the context window — the difference between working, episodic, and semantic memory, the main strategies (running summaries, retrieval/vector memory, external stores, and the memory tool), deciding what is worth remembering, and the discipline of forgetting to avoid noise and privacy problems."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Distinguish **working**, **episodic**, and **semantic** memory for agents.
- Choose a memory **strategy**: summary, retrieval memory, external store, or a memory tool.
- Decide **what** to remember and **when**.
- Apply **forgetting** and privacy discipline so memory helps rather than hurts.

# Why It Matters

Lesson 7 showed that an agent's working memory is just the context window, which is bounded and vanishes
when the session ends. But useful agents need to remember: a support agent should recall a customer's
history; a coding agent should remember decisions it made an hour ago. **Memory systems** are how you
give an agent recall that outlives one context window — and, done carelessly, how you fill it with
noise or leak private data. This is the engineering behind "the assistant that remembers me."

# Concept Explanation

### Kinds of memory

Borrowing loosely from how we describe human memory:

- **Working memory** — the current conversation in the context window. Automatic, bounded, temporary.
- **Episodic memory** — records of *past events* ("last Tuesday the user asked about refunds").
- **Semantic memory** — durable *facts* ("the user prefers metric units," "account tier: gold").
- **Procedural memory** — learned *how-to* (skills, playbooks the agent can reuse).

Everything past working memory lives **outside** the context window and must be **retrieved back in**
when relevant.

### Strategies

1. **Full buffer** — keep the whole history. Simplest; only works while it's small (Lesson 7).
2. **Running summary / compaction** — periodically condense old turns into a summary you carry forward.
   Cheap and keeps continuity; risks dropping detail.
3. **Retrieval (vector) memory** — embed past turns or facts, store them, and retrieve the most relevant
   ones per query (RAG applied to the agent's own history). Scales to long histories; recalls only
   what's relevant.
4. **External structured store** — a database/profile keyed by user or session (preferences, entities,
   state). Precise and queryable; you decide the schema.
5. **Memory tool / files** — give the agent tools to **read and write** its own notes (e.g. a
   file-backed memory the model updates), so it curates memory as part of the task.

These combine: a common design is a **structured profile** for known facts + **retrieval memory** for
past conversations + a **running summary** for the active session.

### What to remember, and when

Don't store everything. Save what's **salient and durable**: stable preferences, key decisions,
important entities, unresolved commitments. Skip the ephemeral chatter. Write to memory at natural
moments — end of a session, after a decision, when the user states a preference — not on every token.

### Forgetting is a feature

Memory that only grows becomes noisy, expensive, and risky. Build in **forgetting**: expire stale
entries (TTL), deduplicate, and resolve contradictions (the newest preference wins). And treat memory
as **sensitive data** — it often contains personal information, so store the minimum, honor deletion
requests, and never persist secrets you don't need. Remembering is a privilege you manage, not a
hoard you accumulate.

# Key Terminology

- **Working memory** — the in-context conversation; bounded and temporary.
- **Episodic memory** — stored records of past events/interactions.
- **Semantic memory** — stored durable facts (preferences, attributes).
- **Retrieval memory** — embedding and retrieving past content when relevant.
- **Memory tool** — tools that let the agent read/write its own persistent notes.
- **TTL (time to live)** — an expiry so stale memories are forgotten.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Old turns | Running summary | Retrieval memory | Summary for continuity of one thread; retrieval when you need to recall specific past details on demand. |
| Facts | Free-text notes | Structured store | Structured for queryable, precise fields (tier, preferences); notes for fuzzy context. |
| Scope | Store everything | Store salient only | Salient-only keeps memory useful, cheap, and privacy-safe; hoarding adds noise and risk. |

# Worked Example

A personal assistant should remember preferences across sessions:

```text
Session 1:  User: "I'm vegetarian and I live in Berlin."
   → Write to the profile store:  {diet: "vegetarian", city: "Berlin"}

Session 2 (days later):  User: "Suggest a restaurant for tonight."
   → Load profile → inject "User is vegetarian, in Berlin" into context
   → Agent suggests a vegetarian place in Berlin — without asking again.
```

The durable facts went to a **structured store** (semantic memory), retrieved at the start of the next
session. Contrast with retrieval memory: if the user later asks "what did we discuss last week?", you'd
embed that query and pull the relevant **episodic** records. Different needs, different memory types.

# Real World Analogy

Agent memory works like **your own memory plus a notebook**. Working memory is what's in your head right
now — vivid but limited, and gone after a good night's sleep. Your notebook is long-term memory: you
don't write down every word of every conversation, just the things worth keeping (a friend's coffee
order, a decision you made), and you cross out what's no longer true. A good agent, like a good
note-taker, is selective about what goes in the notebook and diligent about updating it.

# Examples

## Example 1 — Basic: a running summary

A long chat keeps a one-paragraph "so far" summary that's updated each time old turns are trimmed. The
agent stays coherent over 100 turns while the context stays small.

**Why this works:** summarization preserves the gist of a single conversation at a fraction of the
tokens.

## Example 2 — Real-world: retrieval memory over past tickets

A support agent embeds every resolved ticket. When a customer writes in, it retrieves that customer's
similar past tickets and grounds its reply in them — "last time this was a firmware issue."

**Why this works:** retrieval memory recalls *relevant* history on demand without stuffing every past
interaction into context.

## Example 3 — Pitfall: hoarding everything

An agent saves every message verbatim to long-term memory. Months later, retrieval is noisy,
contradictory ("user likes / dislikes email"), expensive, and full of personal data nobody pruned.

**Why this bites:** memory without selection and forgetting decays into a liability. Store the salient,
expire the stale, resolve conflicts.

# Common Mistakes

- **Storing everything.** Noise, cost, and privacy risk. Save only salient, durable items.
- **Never forgetting.** Without TTL/dedup/conflict resolution, memory rots and contradicts itself.
- **One memory type for all needs.** Facts want a structured store; past events want retrieval; use the
  right tool.
- **Ignoring privacy.** Memory holds personal data; minimize it, secure it, and honor deletion.

# Best Practices

- Combine **structured facts** + **retrieval memory** + a **running summary** as the task needs.
- Write memory at **natural checkpoints**; store **salient, durable** items only.
- Build in **forgetting**: TTL, deduplication, and newest-wins conflict resolution.
- Treat memory as **sensitive**: minimize, secure, and support deletion.

# Summary

- Beyond the bounded **working memory**, agents need **episodic** (events) and **semantic** (facts)
  memory stored outside the window.
- Main strategies: **running summary**, **retrieval/vector memory**, **structured store**, and a
  **memory tool** — often combined.
- Remember the **salient and durable**, at natural checkpoints — not everything.
- **Forgetting and privacy** are features: expire, dedupe, resolve conflicts, and minimize personal
  data.

# Flash Cards

Q: What's the difference between episodic and semantic memory for an agent?
A: Episodic memory stores records of past events (what happened when); semantic memory stores durable facts (preferences, attributes) independent of any single event.

Q: Name the main strategies for agent memory beyond the context window.
A: A running summary/compaction, retrieval (vector) memory over past content, an external structured store, and a memory tool that lets the agent read and write its own notes — often used together.

Q: Why is "store everything" a bad memory strategy?
A: It creates noisy, contradictory, expensive memory full of personal data; effective memory saves only salient, durable items and prunes the rest.

Q: What does building in "forgetting" involve?
A: Expiring stale entries (TTL), deduplicating, and resolving contradictions (newest preference wins) so memory stays accurate, cheap, and useful.

Q: When should an agent write to long-term memory?
A: At natural checkpoints — the end of a session, after a decision, or when the user states a durable preference — not on every message.

Q: Why treat agent memory as sensitive data?
A: It often contains personal information, so you should store the minimum needed, secure it, and honor deletion requests.

# Exercises

### Easy
List five things a personal-assistant agent should remember long-term and five it should *not*. Explain
what makes each durable-and-salient or ephemeral.

### Medium
Design a JSON schema for a user "profile" (semantic memory) with at least four fields, and describe when
each field gets written and updated.

### Challenging
Sketch a memory system combining a structured profile, retrieval memory over past sessions, and a
running summary. Specify what goes where, a TTL policy, how you resolve a contradiction between an old
and new preference, and how a user could request deletion of their data.

# Further Reading

- Anthropic — *Memory tool*: <https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview>
- Anthropic — *Context windows*: <https://docs.claude.com/en/docs/build-with-claude/context-windows>
- Anthropic — *Building effective agents*: <https://www.anthropic.com/engineering/building-effective-agents>
- Anthropic Cookbook: <https://github.com/anthropics/anthropic-cookbook>
