---
id: lesson-08
slug: cost-latency-and-streaming
title: "Cost, Latency, and Streaming"
level: beginner
order: 8
duration: 18
tags:
  - cost
  - latency
  - streaming
  - tokens
  - model-choice
summary: "Keeping agents fast and affordable — how token-based pricing turns tokens into money and time, how to estimate and reduce cost with model choice, prompt caching, batching, and trimming context, why you should stream long responses, and the habit of measuring cost per completed task rather than per request."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Estimate an agent's **cost** from token usage and per-token prices.
- Apply the main **levers** to cut cost and latency.
- Use **streaming** and explain when it matters.
- Measure **cost per completed task**, not just per request.

# Why It Matters

Agents make *many* model calls per task, so small inefficiencies multiply. A design that's fine in a
demo can be surprisingly slow or expensive at scale. The good news: cost and latency are largely under
your control, through a handful of well-understood levers. Knowing them turns "our AI feature is too
expensive" into a solvable engineering problem.

# Concept Explanation

### Tokens are money and time

You pay per **token**, separately for input and output, and more tokens also take longer to process.
So an agent's cost and latency are driven by how many tokens flow through it — across *every* call in
the loop. Prices differ by model; **verify them live** (they change), but as of writing (2026-09-03),
the Claude API per-million-token rates are roughly:

```text
Model              Input $/MTok   Output $/MTok    (MTok = 1,000,000 tokens)
Claude Opus 5           5              25
Claude Sonnet 5         2              10
Claude Haiku 4.5        1               5
Claude Fable 5.1       10              50
```

Output tokens usually cost several times more than input — a reason to ask for concise answers.

### Estimating cost

Cost ≈ (input tokens × input price) + (output tokens × output price), summed over every call. For one
`claude-sonnet-5` call with 3,000 input and 500 output tokens (as of writing):

```text
3,000/1,000,000 × $2  +  500/1,000,000 × $10  =  $0.006 + $0.005  =  $0.011
```

An agent that makes eight such calls to finish a task costs ~$0.09 per task. Multiply by your volume to
see the real bill — and always reason at the **task** level, since agents loop.

### Levers to cut cost and latency

- **Model choice** — use a smaller, cheaper, faster model (Haiku, Sonnet) for easy or high-volume
  steps; reserve the most capable model for the hard ones. Measure that quality holds.
- **Prompt caching** — reuse a stable prefix (system prompt, tools, long context) across calls; cache
  reads cost a fraction of normal input (Lesson 22).
- **Batching** — for non-urgent bulk work, the Batch API runs asynchronously at ~50% off.
- **Trim context** — fewer input tokens per call (Lesson 7); don't resend what you don't need.
- **Right-size `max_tokens` and effort** — cap output sensibly and lower `effort` for simple steps.

### Latency and streaming

By default you wait for the *entire* response before you see anything. **Streaming** delivers tokens as
they're generated, so users see output immediately and long generations don't hit request timeouts.

```python
with client.messages.stream(
    model="claude-opus-5", max_tokens=2048,
    messages=[{"role": "user", "content": "Write a short status report."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)     # show tokens as they arrive
    final = stream.get_final_message()       # the assembled Message when done
```

Streaming doesn't make the total faster, but it dramatically improves *perceived* speed and is
recommended (often required) for large `max_tokens` to avoid timeouts.

### Measure per completed task

A cheaper-looking request that needs more retries or loop steps to finish the job isn't actually
cheaper. Judge cost and latency by **how much it takes to complete the whole task**, and measure on
real inputs before optimizing — don't guess which lever helps.

# Key Terminology

- **Token** — the billed unit of text (~4 characters); input and output are priced separately.
- **MTok** — one million tokens, the unit prices are quoted in.
- **Prompt caching** — reusing a stable prompt prefix so repeats cost a fraction of input price.
- **Batch API** — asynchronous bulk processing at a discount (~50% off) for non-urgent work.
- **Streaming** — receiving output tokens incrementally as they're generated.
- **Cost per task** — total spend to complete a whole task, across all its calls and retries.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Model | Most capable | Smaller/cheaper | Route easy/high-volume steps to a cheaper model; keep the capable one for hard steps — and verify quality. |
| Delivery | Wait for full response | Stream | Stream for user-facing or long outputs; either is fine for short background calls. |
| Timing | Real-time | Batch (async, discounted) | Batch non-urgent bulk jobs to cut cost ~50%; real-time when a user is waiting. |

# Worked Example

A summarization agent processes 10,000 documents, ~2,000 input and ~300 output tokens each, on
`claude-haiku-4-5` (as of writing: $1 / $5 per MTok):

```text
Per doc:  2,000/1e6 × $1  +  300/1e6 × $5  =  $0.002 + $0.0015  =  $0.0035
10,000 docs (real-time):                    ≈ $35
Same job via the Batch API (~50% off):      ≈ $17.50
Add prompt caching for the shared instructions → the input portion drops further.
```

Same task, same quality, roughly half the cost — just by batching and caching. That's the payoff of
knowing the levers.

# Real World Analogy

Using an LLM is like riding in a **taxi with the meter running**. Every token is a tick of the meter,
and output tokens tick faster than input ones. You keep the fare down the same way you would a taxi
ride: take a cheaper car when the trip is simple (a smaller model), don't circle the block (trim
context and cap output), and share the ride for errands that can go together (batching). **Streaming**
is like watching the route on the screen as you go — it doesn't shorten the trip, but you're never left
wondering whether anything is happening.

# Examples

## Example 1 — Basic: pricing one call

Log `usage.input_tokens` and `usage.output_tokens`, multiply by your model's rates, and you have the
exact cost of that call. Doing this from day one makes cost visible instead of a monthly surprise.

**Why this works:** cost is a direct function of tokens and price, both of which you can read and
verify.

## Example 2 — Real-world: routing by difficulty

An agent uses `claude-haiku-4-5` to triage and classify incoming messages, and only escalates the
genuinely hard cases to `claude-opus-5`. Most traffic runs on the cheap model; the expensive one is
reserved for where it earns its cost.

**Why this works:** matching model capability to step difficulty is often the biggest cost lever, with
no quality loss on the easy majority.

## Example 3 — Pitfall: optimizing the wrong number

A team switches to a cheaper model and celebrates lower per-call cost — but the weaker model needs
extra retries and loop steps, so **cost per completed task goes up**. Latency does too.

**Why this bites:** agents loop, so per-request cost is misleading. Always measure per completed task
on real inputs.

# Common Mistakes

- **Measuring per request, not per task.** A cheaper call that triggers more steps can cost more
  overall.
- **Ignoring caching.** Repeated stable prefixes (system prompt, tools) are cheap to cache and
  wasteful not to.
- **`max_tokens` too small.** Truncation forces retries, costing more than a sensible cap.
- **Not streaming long outputs.** Users stare at a blank screen and you risk request timeouts.

# Best Practices

- **Log token usage** from day one and price it against current rates.
- **Route by difficulty**: cheap model for easy/high-volume steps, capable model for hard ones.
- Use **caching** for stable prefixes and the **Batch API** for non-urgent bulk work.
- **Stream** user-facing and long responses; judge everything by **cost per completed task**.

# Summary

- Cost and latency track **tokens**, across every call an agent makes.
- The big levers: **model choice, prompt caching, batching, trimming context, and right-sizing output.**
- **Streaming** improves perceived speed and avoids timeouts on long generations.
- Optimize and measure by **cost per completed task**, on real inputs — not per request.

# Flash Cards

Q: What two things is per-token pricing charged on, and which is usually pricier?
A: Input tokens and output tokens are priced separately, and output tokens usually cost several times more than input tokens.

Q: Name four levers for reducing agent cost.
A: Choosing a smaller/cheaper model for easy steps, prompt caching stable prefixes, batching non-urgent work (~50% off), and trimming context (plus right-sizing max_tokens and effort).

Q: What does streaming change and not change?
A: It delivers tokens as they're generated — improving perceived speed and avoiding timeouts on long outputs — but it does not reduce the total generation time or cost.

Q: Why measure cost per completed task instead of per request?
A: Agents loop and retry, so a cheaper-looking call that needs more steps to finish can raise the total cost of completing the task.

Q: When is the Batch API a good fit?
A: For non-urgent, high-volume work where you can accept asynchronous processing in exchange for roughly a 50% discount.

Q: Why is routing by difficulty an effective cost lever?
A: Most traffic is easy and can run on a cheaper, faster model with no quality loss, reserving the expensive capable model only for the hard cases.

# Exercises

### Easy
Take a recent call's `usage` and compute its exact cost using current published rates. Then estimate
the cost of a task that makes six similar calls.

### Medium
Convert a blocking call in your code to a streaming one and print tokens as they arrive. Note the
difference in when the first output appears versus the total time.

### Challenging
Build a tiny router: classify each request as "easy" or "hard" with a cheap model, send easy ones to
the cheap model and hard ones to a capable model, and log cost per completed task for both a
router and an all-capable baseline. Report which wins and by how much.

# Further Reading

- Anthropic — *Pricing*: <https://docs.claude.com/en/docs/about-claude/pricing>
- Anthropic — *Models overview* (choosing a model): <https://docs.claude.com/en/docs/about-claude/models/overview>
- Anthropic — *Prompt caching*: <https://docs.claude.com/en/docs/build-with-claude/prompt-caching>
- Anthropic — *Streaming messages*: <https://docs.claude.com/en/docs/build-with-claude/streaming>
