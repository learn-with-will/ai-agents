---
id: lesson-18
slug: multi-agent-systems
title: "Multi-Agent Systems"
level: advanced
order: 18
duration: 22
tags:
  - multi-agent
  - orchestration
  - subagents
  - coordination
  - specialization
summary: "When and how to use more than one agent — the reasons multiple agents help (context isolation, specialization, parallel exploration), the lead-and-subagent coordination pattern, how agents communicate, the real costs and failure modes of coordination, and the discipline to reach for multi-agent designs only when a single agent genuinely can't cope."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Explain what a **multi-agent system** is and the genuine reasons to use one.
- Apply the **lead-and-subagent** (orchestrator) coordination pattern.
- Describe how agents **communicate** and where coordination **fails**.
- Decide honestly when a single agent is the better choice.

# Why It Matters

Multi-agent systems are exciting — and frequently overused. Splitting a problem across several
collaborating agents can unlock tasks a single agent can't handle, but it also multiplies cost, adds
coordination overhead, and makes debugging harder. Knowing *when* the split genuinely helps — and when
it's just architecture theater — is what separates an effective design from an expensive, flaky one.

# Concept Explanation

### What a multi-agent system is

A **multi-agent system** has several agents (often called **subagents**) working together on a task,
each with its own context, prompt, and sometimes its own tools or model. They might work in parallel,
hand tasks to one another, or be coordinated by a **lead** (orchestrator) agent.

### Why multiple agents can help

Three real reasons, beyond hype:

- **Context isolation** — each subagent works in its own context window, so a big task (reading 50
  documents) doesn't fill one agent's context. The lead sees only the distilled results.
- **Specialization** — a "researcher," a "coder," and a "critic" can each have a focused prompt and
  toolset, which can outperform one generalist juggling everything.
- **Parallel exploration** — subagents can investigate different angles at the same time, cutting
  wall-clock time on wide, decomposable tasks.

### The lead-and-subagent pattern

The most common shape is an **orchestrator** (lead) that decomposes the task, spawns **subagents** for
the pieces, and **synthesizes** their results:

```text
              ┌──────────── Lead agent ────────────┐
   task ─────▶│ decompose → delegate → synthesize   │────▶ answer
              └───────┬──────────┬──────────┬───────┘
                      ▼          ▼          ▼
                 subagent   subagent   subagent      (own context, run in parallel)
```

A cost-savvy variant runs cheaper models for the workers (e.g. a small model for reading-heavy
sub-tasks) and a capable model for the lead's synthesis.

### How agents communicate

Agents don't share a mind — they exchange **messages** (a subagent returns a result to the lead),
**shared state** (a common scratchpad or store), or **handoffs** (one agent passes control to another).
Clear contracts matter: define exactly what each subagent is asked and what shape it returns, or the
lead gets mush.

### Costs and failure modes

Multi-agent isn't free: it uses **more tokens** (each agent has its own prompt and context), adds
**latency and coordination overhead**, and introduces new failure modes — **compounding errors** (a
subagent's mistake poisons the synthesis), **agents talking in circles**, and **harder debugging**
(which agent went wrong?). As a rule, more agents multiply both capability *and* cost/risk. Start with a
single agent; add agents only when context or focus genuinely can't be handled by one.

# Key Terminology

- **Multi-agent system** — several agents collaborating on a task.
- **Subagent** — an agent spawned to handle a piece of the work, with its own context.
- **Lead / orchestrator agent** — the agent that decomposes, delegates, and synthesizes.
- **Handoff** — passing control (and context) from one agent to another.
- **Context isolation** — giving each subagent its own context window.
- **Compounding error** — a subagent's mistake propagating into the combined result.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Agents | Single agent | Multiple agents | Single unless one context/focus can't cover the task; multi for isolation, specialization, or parallelism. |
| Worker models | Same capable model | Cheaper workers + capable lead | Cheaper workers cut cost on reading-heavy subtasks; keep a capable lead for synthesis. |
| Communication | Messages/results | Shared state | Messages for clean contracts; shared state when agents must build on a common artifact. |

# Worked Example

A research task: *"Compare the privacy policies of five services."*

```text
Single agent:  must read all five policies in one context — long, expensive, easy to lose track.

Multi-agent:
   Lead: decompose into "analyze service X's policy" ×5
   Spawn 5 subagents in parallel, each reads ONE policy in its own context, returns a 5-point summary
   Lead: synthesize the five summaries into a comparison table
```

Each subagent stays focused and within a manageable context; they run concurrently (faster); the lead
integrates distilled results instead of raw documents. This is exactly the kind of **wide, decomposable,
reading-heavy** task where multi-agent earns its overhead — and note it still costs more tokens than a
single call would, justified here by the isolation and parallelism.

# Real World Analogy

A multi-agent system is a **team with a manager**. For a big report, a manager splits the work among
specialists — each researches their piece without needing to know everyone else's — then integrates the
findings. That's powerful for large projects, but you wouldn't assemble a five-person team to answer a
quick email: the coordination cost would dwarf the work. Teams shine on big, divisible problems and are
pure overhead on small ones — the same calculus applies to agents.

# Examples

## Example 1 — Basic: lead plus research subagents

A lead agent spawns two subagents to research two topics in parallel, then combines their summaries. The
lead's context stays small; the subagents stay focused.

**Why this works:** context isolation and parallelism fit a task that naturally splits into independent
parts.

## Example 2 — Real-world: a research system

A research assistant uses a lead agent to plan a query, dispatches subagents to search and read
different sources concurrently, and synthesizes a cited report. The design trades higher token cost for
breadth and speed a single agent couldn't match.

**Why this works:** broad, open-ended research is decomposable and reading-heavy — the sweet spot for
multi-agent, with the extra cost accepted deliberately.

## Example 3 — Pitfall: multi-agent theater

A team builds three agents that pass a simple task back and forth, "discussing" it. It's slower, costs
3× the tokens, and produces the same answer a single agent gives directly.

**Why this bites:** coordination overhead with no isolation or parallelism benefit is pure waste. If one
agent can do it, use one agent.

# Common Mistakes

- **Reaching for multi-agent by default.** Most tasks are better as a single agent or a workflow.
- **Vague subagent contracts.** Unclear asks and return shapes make the lead's synthesis unreliable.
- **Ignoring cost.** Each agent multiplies tokens; multi-agent can be several times more expensive.
- **No error containment.** A subagent's mistake can silently poison the final result without checks.

# Best Practices

- Use multi-agent for **context isolation, specialization, or parallel exploration** — not by default.
- Give each subagent a **clear task and return contract**; keep the lead's context focused on results.
- Consider **cheaper models for workers** and a capable model for the lead.
- **Contain errors**: validate subagent outputs before synthesis, and cap agents, depth, and budget.

# Summary

- A **multi-agent system** has several agents collaborating, often a **lead** delegating to
  **subagents**.
- It genuinely helps with **context isolation, specialization, and parallel exploration**.
- It costs **more tokens** and adds **coordination overhead** and new failure modes.
- Prefer a **single agent** until a task clearly needs the split; then use clear contracts and error
  containment.

# Flash Cards

Q: What are the three genuine reasons to use multiple agents?
A: Context isolation (each subagent has its own context window), specialization (focused prompts and tools per role), and parallel exploration (investigating angles concurrently).

Q: Describe the lead-and-subagent (orchestrator) pattern.
A: A lead agent decomposes the task, spawns subagents to handle the pieces (each in its own context), and synthesizes their returned results into the final answer.

Q: What are the main costs of multi-agent systems?
A: More tokens (each agent has its own prompt and context), added latency and coordination overhead, and new failure modes like compounding errors and harder debugging.

Q: When is a single agent the better choice?
A: Whenever one agent's context and focus can cover the task — coordination overhead only pays off for wide, decomposable, or context-heavy work.

Q: How do agents in a multi-agent system communicate?
A: Through messages (a subagent returns a result to the lead), shared state (a common scratchpad or store), or handoffs (passing control and context to another agent).

Q: Why can cheaper models make sense for worker subagents?
A: Reading-heavy or narrow sub-tasks often don't need the most capable model, so using a cheaper model for workers cuts cost while a capable lead handles synthesis.

# Exercises

### Easy
Name two tasks where multiple agents clearly help and two where a single agent is better. Explain the
distinguishing factor.

### Medium
Design a lead-and-subagent system for a research question. Specify the lead's decomposition, each
subagent's exact task and return shape, and how the lead synthesizes — then estimate how its token cost
compares to a single agent.

### Challenging
Take the multi-agent design above and add error containment: how the lead validates each subagent's
output, what it does when one fails, and caps on the number of subagents and total budget. Then argue
whether the task actually justifies multi-agent over a single agent.

# Further Reading

- Anthropic — *Building effective agents* (orchestrator-workers): <https://www.anthropic.com/engineering/building-effective-agents>
- Anthropic — *Multi-agent research system*: <https://www.anthropic.com/engineering/built-multi-agent-research-system>
- Anthropic — *Managed Agents* (multi-agent sessions): <https://docs.claude.com/en/docs/managed-agents/overview>
- Anthropic Cookbook: <https://github.com/anthropics/anthropic-cookbook>
