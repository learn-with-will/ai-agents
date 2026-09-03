---
id: lesson-05
slug: tool-use-basics
title: "Tool Use Basics (Function Calling)"
level: beginner
order: 5
duration: 20
tags:
  - tool-use
  - function-calling
  - tool-result
  - schemas
  - client-vs-server
summary: "How a model calls the functions you give it — defining a tool with a name, description, and input schema; the round trip where the model returns a tool_use block, your code executes it, and you send back a tool_result; the crucial fact that the model never runs your tool itself; and the difference between client and server tools."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Define a **tool** with a name, description, and `input_schema`.
- Trace the tool-use **round trip**: `tool_use` → you execute → `tool_result` → answer.
- State clearly why **the model does not run your tools**.
- Tell apart **client tools** (you execute) and **server tools** (Anthropic executes).

# Why It Matters

A model on its own can only produce text from what it already knows. It can't check today's weather,
read your database, or send an email. **Tool use** (also called **function calling**) is what connects
the model to the real world — and it's the single mechanism that turns a chatbot into an agent. Every
capable agent, from a coding assistant to a research bot, is built on the round trip you'll learn here.

# Concept Explanation

### What a tool is

A **tool** is a function you describe to the model: a **name**, a plain-English **description** of what
it does and when to use it, and an **`input_schema`** (JSON Schema) for its arguments. You define it;
the model decides *when* to call it, based on the description. Good descriptions are as important as
good code — they're how the model knows what the tool is for (much more in Lesson 9).

```python
tools = [{
    "name": "get_weather",
    "description": "Get the current weather for a given location.",
    "input_schema": {
        "type": "object",
        "properties": {
            "location": {"type": "string", "description": "City and state, e.g. San Francisco, CA"}
        },
        "required": ["location"],
    },
}]
```

### The round trip

Here's the whole dance for one tool call. **The model requests; your code executes; you return the
result.**

```text
1. You  → model:  user question + the tools list
2. model → you:   stop_reason "tool_use" + a tool_use block  {name: get_weather, input: {location: "..."}}
3. You  → tool:   run get_weather("San Francisco, CA")  → "15°C, partly cloudy"   # YOUR code
4. You  → model:  the assistant's tool_use turn, then a user turn with a tool_result block
5. model → you:   the final text answer, using the result
```

In code (continuing the example):

```python
messages = [{"role": "user", "content": "What's the weather in San Francisco?"}]
resp = client.messages.create(model="claude-opus-5", max_tokens=1024, tools=tools, messages=messages)

# The model asked to call a tool.
tool_use = next(b for b in resp.content if b.type == "tool_use")
result = get_weather(**tool_use.input)   # YOUR function actually runs here

# Send the result back so the model can answer.
messages.append({"role": "assistant", "content": resp.content})
messages.append({"role": "user", "content": [
    {"type": "tool_result", "tool_use_id": tool_use.id, "content": result},
]})
final = client.messages.create(model="claude-opus-5", max_tokens=1024, tools=tools, messages=messages)
```

The `tool_result` must reference the `tool_use_id` it answers, and it goes in a **`user`** message
(it's an observation you're feeding back). If your tool failed, return a `tool_result` with
`"is_error": true` and a message — don't silently drop it.

### The model never runs your tool

This is the point people miss most: for tools you define (**client tools**), the model **cannot**
execute anything. It only emits a structured request — `{name, input}` — and pauses. *Your* code runs
the function and hands back the result. The model is the decider; your program is the hands.

### Client vs. server tools

- **Client tools** — functions you define; **you** execute them (weather lookups, DB queries, sending
  email). This is the default and the focus of this course.
- **Server tools** — Anthropic-hosted tools (like **web search** and **code execution**) that run on
  Anthropic's infrastructure; you declare them and get results back without writing a handler.

The mental model is identical — the model asks for a capability — but who runs the code differs.

### Letting the model choose, or not

By default (`tool_choice: {"type": "auto"}`) the model decides each turn whether to call a tool or
answer directly. You can nudge this in the system prompt ("use the tools before answering"), require a
call, or forbid calls (`none`). Parallel calls are on by default; `disable_parallel_tool_use: true`
limits it to one call per turn while you're learning.

# Key Terminology

- **Tool / function calling** — giving the model functions it can request by name.
- **`input_schema`** — the JSON Schema describing a tool's arguments.
- **`tool_use` block** — the model's structured request to call a tool (name + input).
- **`tool_result` block** — your reply carrying the tool's output, keyed by `tool_use_id`.
- **Client tool** — a tool your code executes; **server tool** — one Anthropic executes.
- **`tool_choice`** — controls whether the model may/must/can't call a tool (`auto`/`any`/`tool`/`none`).

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Who executes | Client tool (your code) | Server tool (Anthropic) | Your data/actions → client tool; hosted capabilities like web search → server tool. |
| Tool choice | `auto` (model decides) | Forced (`any`/`tool`) | `auto` for normal agents; force only when a call is truly mandatory. |
| Parallelism | Parallel calls on | `disable_parallel_tool_use` | Disable while learning/debugging; enable to let the model batch independent calls. |

# Worked Example

Ask "What's the weather in San Francisco?" with the `get_weather` tool. The first response:

```json
{
  "stop_reason": "tool_use",
  "content": [
    { "type": "text", "text": "Let me check that." },
    { "type": "tool_use", "id": "toolu_01A...", "name": "get_weather",
      "input": { "location": "San Francisco, CA" } }
  ]
}
```

Your code runs `get_weather("San Francisco, CA")`, gets `"15°C, partly cloudy"`, and sends it back as a
`tool_result` with `tool_use_id: "toolu_01A..."`. The model's second response is the finished answer:
*"It's currently 15°C and partly cloudy in San Francisco."* Notice the model paused at step 2 and did
nothing until you supplied the observation — that pause is the heart of tool use.

# Real World Analogy

The model is like a **brilliant analyst locked in a room with no phone or internet**. Ask a question
it can't answer from memory and it writes a precise note — "Please look up the current weather in San
Francisco" — and slides it under the door. *You* fetch the answer and slide it back. Only then does the
analyst finish the report. It's superb at deciding *what* information it needs and *how* to use it, but
it physically cannot reach outside the room. Your code is the messenger.

# Examples

## Example 1 — Basic: one tool call

The `get_weather` round trip above is the minimal case: one tool, one call, one result, one answer.
Master this and every agent is a repetition of it.

**Why this works:** it isolates the core mechanic — request, execute, return — without a loop or
multiple tools to distract.

## Example 2 — Real-world: a database lookup

A support agent has a `lookup_order(order_id)` tool backed by your database. The model calls it with
the id from the user's message, your code queries the DB, and the model answers using the row. The
model never touches the database — it just asks for the lookup.

**Why this works:** the tool is the safe boundary between the model and your systems; your code decides
what the query is allowed to do.

## Example 3 — Pitfall: assuming the model executed the tool

A beginner sees the `tool_use` block, assumes the weather was fetched, and reads `content[0].text` as
the answer — but that text is just "Let me check that." The real answer never comes because they never
ran the tool or returned a `tool_result`.

**Why this bites:** a `tool_use` block is a *request*, not a result. Until you execute and return a
`tool_result`, the model is still waiting.

# Common Mistakes

- **Thinking the model runs your tool.** For client tools it doesn't — your code executes and returns
  the result.
- **Forgetting the `tool_result`.** Without it (keyed by `tool_use_id`), the model can't finish.
- **Dropping errors.** On failure, return a `tool_result` with `is_error: true`, not nothing.
- **Vague tool descriptions.** The model chooses tools by their descriptions; weak ones cause wrong or
  missing calls.

# Best Practices

- Write **clear, specific descriptions** and precise `input_schema`s — they drive the model's choices.
- Return the **`tool_result`** in a user message, keyed by the matching `tool_use_id`.
- **Report failures** back as `is_error` results so the model can recover or ask for help.
- Start with **`auto`** tool choice and **one tool at a time**; add complexity once the round trip is
  solid.

# Summary

- A **tool** is a name + description + `input_schema`; the model decides when to call it.
- The round trip is **`tool_use` → you execute → `tool_result` → answer**.
- For **client tools, the model never executes anything** — your code does; **server tools** run on
  Anthropic's infrastructure.
- Return results (and errors) as **`tool_result`** blocks keyed by `tool_use_id`.

# Flash Cards

Q: What three things define a tool?
A: A name, a plain-English description of what it does and when to use it, and an input_schema (JSON Schema) for its arguments.

Q: Who executes a client tool — the model or your code?
A: Your code. The model only returns a tool_use block requesting the call; it pauses until you run the function and send back a tool_result.

Q: What is the tool-use round trip?
A: The model returns a tool_use block (stop_reason "tool_use"), your code executes the tool, and you send the output back as a tool_result so the model can produce the final answer.

Q: How do you report a tool failure to the model?
A: Return a tool_result with is_error set to true and a message, so the model can recover or ask the user, rather than silently dropping it.

Q: What's the difference between a client tool and a server tool?
A: You execute client tools in your own code; Anthropic executes server tools (like web search) on its infrastructure and returns the results directly.

Q: Why must a tool_result reference a tool_use_id?
A: It tells the model which specific tool call the result answers, so it can match observations to requests within the conversation.

# Exercises

### Easy
Define a `get_time(timezone)` tool schema. Ask the model a question that needs it and print the
`tool_use` block it returns — without executing anything yet.

### Medium
Complete the round trip for a `calculator(expression)` tool: run the model, execute the requested
calculation in your code, return a `tool_result`, and print the model's final answer.

### Challenging
Make your tool fail on purpose (e.g. an invalid input) and return a `tool_result` with
`is_error: true`. Observe how the model reacts, then improve your tool's error message so the model
recovers gracefully. Note what wording helped.

# Further Reading

- Anthropic — *Tool use (function calling) overview*: <https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview>
- Anthropic — *Handling tool calls*: <https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview>
- Anthropic Cookbook — *Tool use*: <https://github.com/anthropics/anthropic-cookbook>
- OpenAI — *Function calling* (for contrast): <https://platform.openai.com/docs/guides/function-calling>
