---
id: lesson-03
slug: prompting-for-agents
title: "Prompting for Agents"
level: beginner
order: 3
duration: 20
tags:
  - prompting
  - system-prompt
  - few-shot
  - instructions
  - effort
summary: "How to write the instructions that steer an agent — the system prompt that sets its role, rules, and tool guidance; being explicit and specific; using few-shot examples; and steering how hard current models think with effort instead of the retired temperature and prefill knobs."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Write a **system prompt** that gives an agent a role, rules, and tool guidance.
- Make instructions **explicit and specific** instead of hoping the model guesses.
- Use **few-shot examples** to lock in a format or behavior.
- Steer how much a modern model **reasons** using effort, and know why old knobs are gone.

# Why It Matters

The model is capable, but it can't read your mind. The prompt is the entire interface between what you
want and what the agent does — a vague prompt produces a vague, unreliable agent, while a precise one
produces a dependable one. Prompting is the highest-leverage, cheapest thing you can change: no new
tools, no new code, just clearer words. Every later capability (tools, RAG, planning) still rides on
top of a well-written prompt.

# Concept Explanation

### The system prompt

Requests carry an optional top-level **`system`** prompt, separate from the conversation. It's where
you set the agent's **role**, its **rules**, and how it should use its **tools** — the stable framing
that applies to every turn.

```python
resp = client.messages.create(
    model="claude-opus-5",
    max_tokens=1024,
    system=(
        "You are a support agent for Acme. Be concise and friendly. "
        "Always look up the customer's order with the tools before answering. "
        "If you are unsure, say so and offer to escalate — never invent order details."
    ),
    messages=[{"role": "user", "content": "Where is order #4471?"}],
)
```

Keep the `system` prompt stable across turns (it's also what prompt caching reuses — Lesson 22).

### Be explicit and specific

Models follow instructions, but only the ones you actually give. Prefer concrete, testable directions
over vague hopes:

- Vague: "Answer helpfully."
- Explicit: "Answer in at most three sentences. If the question needs order data, call `lookup_order`
  first. If you can't find the order, say so and offer to escalate."

Say what **to do** rather than only what to avoid, name any required **format**, and state how to
handle **edge cases** (missing data, ambiguity). Explicit rules are what make an agent's behavior
predictable.

### Few-shot examples

Sometimes the fastest way to convey a format or a judgment call is to *show* it. **Few-shot prompting**
puts a couple of example input→output pairs in the prompt so the model matches the pattern:

```text
Classify the sentiment as positive, negative, or neutral.

Review: "Shipping was slow but the product is great." → mixed-leaning-positive
Review: "Broke on day one." → negative
Review: "It's fine, does the job." → neutral
Review: "Absolutely love it!" →
```

Two or three well-chosen examples often beat a paragraph of description — especially for edge cases
where a rule is hard to phrase but easy to demonstrate.

### Steering how hard the model thinks

Current Claude models use **adaptive thinking**: the model itself decides when and how much to reason
internally before answering. You don't set a fixed "thinking budget"; instead you steer depth with the
**effort** setting (`low` → `max`, default `high` as of writing).

```python
resp = client.messages.create(
    model="claude-opus-5",
    max_tokens=2048,
    thinking={"type": "adaptive"},
    output_config={"effort": "high"},   # lower for cheap/simple work, higher for hard reasoning
    messages=[{"role": "user", "content": "Plan the steps to migrate this database."}],
)
```

Two knobs from older models are **gone** on current ones, so prompts written years ago need updating:
sampling controls like `temperature`/`top_p` are removed (use effort instead), and **assistant
prefill** (pre-writing the start of the reply) returns an error — control the output format with
instructions or structured outputs (Lesson 4) instead. Verify the exact behavior for your model
against the docs "as of writing."

# Key Terminology

- **System prompt** — the top-level `system` text that sets role, rules, and tool guidance.
- **Zero-shot** — prompting with instructions only, no examples.
- **Few-shot** — including a handful of example input→output pairs to set a pattern.
- **Adaptive thinking** — the model decides how much to reason; steered by effort, not a fixed budget.
- **Effort** — the setting (`low`…`max`) that trades reasoning depth and token spend against speed.
- **Prefill** — pre-writing the assistant's opening tokens; removed on current models.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Examples | Zero-shot (instructions only) | Few-shot (show examples) | Few-shot when format/judgment is easier shown than described; zero-shot when a clear rule suffices. |
| Instruction style | Terse | Detailed with edge cases | Detail where mistakes are costly; terseness where the task is obvious. Test both. |
| Effort | Low | High | Low for simple, high-volume calls; high for hard reasoning and planning. Measure the trade-off. |

# Worked Example

Turning a weak prompt into a strong one:

```text
Weak:   "You are a helpful assistant. Help the user."

Strong: "You are a scheduling assistant. Your job: propose one meeting time.
         Rules:
         - Call check_calendar before proposing a time.
         - Only propose slots where everyone is free.
         - Reply in the format: 'Proposed: <day> <time> (<timezone>)'.
         - If no shared slot exists in the next 5 business days, say so and ask
           whether to look further out."
```

The strong version names the **role**, the **goal**, the **tool** to use, the **constraints**, the
**output format**, and the **edge case**. That's the difference between an agent that mostly works and
one you can rely on.

# Real World Analogy

Prompting an agent is like **briefing a new contractor**. "Make it nice" gets you something, but
probably not what you pictured. A good brief states the goal, the constraints ("under budget X, done by
Friday"), the standard to match (here are two examples I like), and what to do if they hit a snag
("call me before changing the plan"). The clearer the brief, the less rework — and, unlike a human, the
model won't fill silent gaps with your unstated preferences.

# Examples

## Example 1 — Basic: a role via the system prompt

Setting `system="You are a terse assistant. Answer in one sentence."` reliably shortens replies across
the whole conversation, without repeating the instruction every turn.

**Why this works:** the system prompt is stable framing applied to every turn, so it's the right home
for role and style.

## Example 2 — Real-world: guiding tool use

A support agent's system prompt says: "Always call `lookup_order` before answering questions about an
order. Never state a delivery date you didn't get from a tool." The agent now grounds its answers in
real data instead of guessing.

**Why this works:** explicit tool guidance in the prompt shapes *when* the model reaches for tools —
prompt engineering and tool use reinforce each other.

## Example 3 — Pitfall: contradictory or vague instructions

A prompt says "Be extremely thorough and detailed" and also "Always answer in one short sentence." The
model can't satisfy both, so its behavior becomes erratic and depends on wording it happens to weight
more.

**Why this bites:** contradictions and vagueness push the decision back onto the model, which makes
behavior unpredictable. Resolve conflicts and be specific.

# Common Mistakes

- **Vague instructions.** "Be helpful" isn't a spec. Say what to do, in what format, and how to handle
  edge cases.
- **Contradictory rules.** Conflicting instructions produce inconsistent behavior. Read your prompt for
  clashes.
- **Copying old prompt tricks.** `temperature=0` and prefill patterns don't apply on current models;
  use effort and structured outputs instead.
- **Never iterating.** The first prompt is a draft. Test on real inputs and refine (and measure —
  Lesson 16).

# Best Practices

- Put **role, rules, and tool guidance** in a stable `system` prompt.
- Be **explicit**: name the format, the constraints, and the edge-case behavior.
- Reach for **few-shot examples** when a pattern is easier shown than told.
- Tune **effort** to the task's difficulty; verify current knobs against the docs "as of writing."

# Summary

- The **system prompt** sets an agent's role, rules, and tool guidance for every turn.
- **Explicit, specific** instructions — with formats and edge cases — make behavior predictable.
- **Few-shot examples** convey patterns that are hard to describe in words.
- Current models use **adaptive thinking** steered by **effort**; `temperature`/`top_p` and **prefill**
  are gone — control format with instructions or structured outputs.

# Flash Cards

Q: What belongs in the system prompt?
A: The stable framing for every turn — the agent's role, its rules and constraints, and guidance on when and how to use its tools.

Q: What is few-shot prompting?
A: Including a handful of example input→output pairs in the prompt so the model matches the demonstrated pattern, instead of relying on instructions alone.

Q: On current Claude models, how do you steer how much the model reasons?
A: With adaptive thinking plus the effort setting (low to max); there is no fixed budget_tokens thinking budget anymore.

Q: Which older prompting knobs are removed on current models?
A: Sampling controls like temperature and top_p, and assistant prefill — use effort for depth and structured outputs or instructions for format.

Q: Why is "be helpful" a weak instruction?
A: It's vague and untestable; it leaves the format, constraints, and edge-case handling up to the model, which makes behavior unpredictable.

Q: Why avoid contradictory instructions?
A: The model can't satisfy conflicting rules, so it weights one arbitrarily and behaves inconsistently across inputs.

# Exercises

### Easy
Take a one-line prompt you've used ("summarize this") and rewrite it with an explicit role, an output
format, and one edge-case rule. Run both and compare the replies.

### Medium
Write a few-shot prompt (three examples) that classifies short messages into three categories of your
choice. Test it on five new messages and note any it gets wrong; adjust the examples to fix them.

### Challenging
Write a system prompt for a small agent that has one tool. Include when to call the tool, the output
format, and how to behave when the tool returns nothing. Then try to break your own prompt with three
adversarial inputs and tighten the rules to handle them.

# Further Reading

- Anthropic — *Prompt engineering*: <https://docs.claude.com/en/docs/build-with-claude/prompt-engineering>
- Anthropic — *Extended / adaptive thinking*: <https://docs.claude.com/en/docs/build-with-claude/thinking>
- Anthropic — *Effort*: <https://docs.claude.com/en/docs/build-with-claude/effort>
- Anthropic — *Building effective agents*: <https://www.anthropic.com/engineering/building-effective-agents>
