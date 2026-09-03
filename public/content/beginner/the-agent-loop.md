---
id: lesson-06
slug: the-agent-loop
title: "The Agent Loop"
level: beginner
order: 6
duration: 20
tags:
  - agent-loop
  - agentic
  - iterations
  - parallel-tools
  - safety-limits
summary: "Turning the single tool-use round trip into a real agent — the while-loop that keeps calling the model until it stops requesting tools, how to handle several tool calls in one turn by returning all results together, why you must cap iterations and budget, and how the SDK's Tool Runner can drive the loop for you."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Write the **agentic loop**: keep calling the model until it stops requesting tools.
- Handle **multiple tool calls** in a single turn correctly.
- Add **safety limits** (max steps, budget) so a loop can't run away.
- Decide when to hand the loop to the SDK's **Tool Runner** instead of writing it yourself.

# Why It Matters

Lesson 5 gave you one round trip. But real tasks need many: look something up, use the result to
decide the next lookup, then act. The **agent loop** is what strings those steps together — and it is,
almost literally, *what an agent is*. It's also where things go wrong (infinite loops, runaway cost),
so learning to write it *with limits* is as important as writing it at all.

# Concept Explanation

### From one round trip to a loop

In Lesson 5 you stopped after one tool call. To make an agent, you simply **repeat**: every time the
model responds with `stop_reason: "tool_use"`, execute the calls, return the results, and ask again —
until the model responds *without* requesting a tool (it's done).

```python
messages = [{"role": "user", "content": "What's the weather in the capital of France?"}]

for step in range(10):                      # a hard cap — never loop unbounded
    resp = client.messages.create(
        model="claude-opus-5", max_tokens=1024, tools=tools, messages=messages,
    )
    if resp.stop_reason != "tool_use":
        break                               # no tool requested → the model has answered

    messages.append({"role": "assistant", "content": resp.content})

    tool_results = []
    for block in resp.content:              # a turn may contain several tool_use blocks
        if block.type == "tool_use":
            output = run_tool(block.name, block.input)   # your dispatch to the right function
            tool_results.append(
                {"type": "tool_result", "tool_use_id": block.id, "content": output}
            )

    messages.append({"role": "user", "content": tool_results})   # ALL results in ONE message

print(resp.content[0].text)
```

That loop — perceive, decide, act, observe, repeat — is the perceive→decide→act→observe cycle from
Lesson 1, now in code.

### Handling several tool calls at once

A single turn can contain **multiple `tool_use` blocks** (the model wants to do things in parallel,
e.g. look up two orders). Execute them all, then return **all** their `tool_result` blocks together in
**one** `user` message. Splitting them across multiple messages quietly teaches the model to stop
making parallel calls — so keep them together, and include a result for **every** call (use `is_error`
for any that failed).

### Stop conditions and safety limits

The natural stop is "the model answered without a tool call." But you must also defend against loops
that never stop:

- **Max iterations** — cap the number of steps (the `range(10)` above). If it's hit, stop and report.
- **Budget** — cap tokens or dollars spent per task; some APIs offer a task-budget signal so the model
  paces itself.
- **No-progress detection** — if the agent repeats the same call with the same input, break the loop.

An agent without limits is a bug waiting to bill you. Treat the cap as mandatory, not optional.

### Let the SDK drive the loop

Writing the loop by hand (as above) teaches you how it works and gives you full control. Once you
understand it, the SDKs offer a **Tool Runner** helper that runs the request→execute→loop cycle for
you: you supply the tool functions, it handles the plumbing. Use the manual loop when you need custom
control (approval gates, logging, unusual stop conditions); reach for the Tool Runner to skip the
boilerplate once the mechanics are second nature.

# Key Terminology

- **Agentic loop** — repeatedly calling the model and executing tools until it stops requesting them.
- **Iteration / step** — one pass through the loop (one model call + any tool executions).
- **Parallel tool use** — several `tool_use` blocks in a single turn, executed together.
- **Max iterations** — a hard cap on loop steps to prevent runaway behavior.
- **Task budget** — a token/dollar cap for a task so the agent finishes gracefully.
- **Tool Runner** — an SDK helper that drives the loop over the tools you define.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Loop | Write it yourself | Use the Tool Runner | Hand-write to learn or for custom control; Tool Runner to cut boilerplate. |
| Limit | Hard max iterations | "Trust the model to stop" | Always cap. Unbounded loops can run forever and rack up cost. |
| Results | All in one user message | One message per call | Always batch all results in one message; splitting suppresses parallel calls. |

# Worked Example

Goal: *"What's the weather in the capital of France?"* with `get_capital` and `get_weather` tools.

```text
Step 1  model → tool_use get_capital({"country": "France"})           stop_reason: tool_use
        you   → tool_result "Paris"
Step 2  model → tool_use get_weather({"location": "Paris, France"})    stop_reason: tool_use
        you   → tool_result "18°C, clear"
Step 3  model → "The capital of France is Paris, where it's 18°C..."   stop_reason: end_turn  → break
```

Three model calls, two tool executions, one loop. The model used the result of step 1 to form the call
in step 2 — chaining you didn't hard-code. And because you capped the loop at 10 steps, a
misbehaving run could never spin forever.

# Real World Analogy

The agent loop is like **cooking from a recipe you're improvising**. You taste (observe), decide the
dish needs salt (decide), add it and stir (act), then taste again — looping until it's right. A good
cook also sets limits: "if it's not done in 40 minutes, I'll stop and serve what I have," so dinner
never runs infinitely late. The loop plus the timer is the whole idea: iterate toward the goal, but
never without a stopping rule.

# Examples

## Example 1 — Basic: a one-tool loop

An agent with a single `search` tool loops: search, read results, decide whether another search is
needed, and finally answer. Often it's one iteration; sometimes three. The loop handles both without
special-casing.

**Why this works:** the same `while stop_reason == "tool_use"` structure covers one step or many.

## Example 2 — Real-world: multi-tool research

A research agent has `web_search`, `fetch_page`, and `note`. It searches, fetches the most promising
pages, jots notes, searches again to fill gaps, and writes a summary — many iterations, several tools,
all driven by the same loop with a step cap.

**Why this works:** looping lets the model adapt its plan to what it finds, which is exactly what
open-ended tasks need.

## Example 3 — Pitfall: the runaway loop

An agent keeps calling `search` with slightly reworded queries, never satisfied, never stopping. With
no iteration cap it burns tokens until someone notices the bill.

**Why this bites:** models can fail to recognize they're done or stuck. A hard max-iterations limit
(and no-progress detection) is what turns a runaway into a graceful stop.

# Common Mistakes

- **No iteration cap.** Always bound the loop; unbounded agents can run forever.
- **Splitting parallel results.** Return every `tool_result` for a turn in one user message, or the
  model stops parallelizing.
- **Missing a result.** Every `tool_use` needs a matching `tool_result` (success or `is_error`), or the
  next call errors.
- **Forgetting to append the assistant turn.** You must add the model's `tool_use` message before the
  results, or the conversation is malformed.

# Best Practices

- **Cap iterations and budget** on every loop; report clearly when a cap is hit.
- Return **all** `tool_result`s for a turn in **one** user message; include errors.
- Add **no-progress detection** (same call, same input → stop).
- Use the manual loop to learn and for custom control; graduate to the **Tool Runner** for plumbing.

# Summary

- An agent is the tool-use round trip **repeated in a loop** until the model stops requesting tools.
- A turn may hold **several tool calls**; execute them all and return every result in **one** message.
- **Always cap** iterations and budget — an unbounded loop is a runaway.
- Write the loop yourself to understand it; use the **Tool Runner** to skip the boilerplate later.

# Flash Cards

Q: What condition ends the agent loop naturally?
A: When the model responds without requesting a tool (stop_reason is not "tool_use") — that means it has produced its final answer.

Q: If one turn has three tool_use blocks, how do you return the results?
A: Execute all three and return all three tool_result blocks together in a single user message; splitting them across messages suppresses future parallel tool calls.

Q: Why must every agent loop have a maximum iteration count?
A: Models can fail to realize they're done or get stuck repeating actions; a hard cap turns a potential runaway (and runaway cost) into a graceful stop.

Q: What is the Tool Runner?
A: An SDK helper that drives the request→execute→loop cycle for you over the tools you define, so you don't hand-write the loop.

Q: What are the repeating stages of the loop?
A: Perceive the context, decide the next action, act by executing a tool, and observe the result — repeating until the model answers.

Q: Besides a max-iteration cap, what's another way to stop a stuck loop?
A: No-progress detection — if the agent repeats the same tool call with the same input, break out instead of looping forever.

# Exercises

### Easy
Add a `range(N)` cap to the tool-use code from Lesson 5 so it loops until the model stops calling
tools. Print how many iterations each question took.

### Medium
Give your agent two tools that must be used in sequence (e.g. `get_capital` then `get_weather`). Trace
and print each iteration's tool call and result to see the chaining.

### Challenging
Add a runaway guard: detect when the same tool is called with the same input twice in a row and break
with a clear message. Test it by giving the agent an impossible task and confirm it stops instead of
looping.

# Further Reading

- Anthropic — *How tool use works* (the agentic loop): <https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview>
- Anthropic — *Building effective agents*: <https://www.anthropic.com/engineering/building-effective-agents>
- Anthropic Cookbook — *Tool use and agents*: <https://github.com/anthropics/anthropic-cookbook>
- Anthropic — *Tool use overview* (Tool Runner): <https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview>
