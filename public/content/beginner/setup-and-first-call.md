---
id: lesson-02
slug: setup-and-first-call
title: "Setup and Your First API Call"
level: beginner
order: 2
duration: 18
tags:
  - setup
  - messages-api
  - sdk
  - api-keys
  - tokens
summary: "Getting a working setup and making your first call to an LLM — installing the Anthropic SDK, keeping your API key safe in an environment variable, sending a request to the Messages API in Python and TypeScript, and reading the response's content blocks, token usage, and stop reason."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Install an LLM SDK and store your **API key** safely.
- Send a request to the **Messages API** and read the reply.
- Identify the parts of a response: **content blocks**, **usage**, and **stop reason**.
- Hold a short **multi-turn** conversation by resending history.

# Why It Matters

Every agent you build — no matter how sophisticated — bottoms out in one thing: a call to a model over
HTTP. Get comfortable with that single call and everything else is composition. This lesson gets you
from nothing to a working request and, just as important, teaches you to *read* what comes back, so the
later lessons on tools and loops feel like small additions rather than magic.

# Concept Explanation

### One endpoint: the Messages API

With Claude, essentially everything goes through a single endpoint: **`POST /v1/messages`**. You send
a list of **messages** (the conversation so far) and a few parameters; you get back the model's next
message. Tools, structured output, and thinking are all *features of this one request*, not separate
APIs. Learn this shape once and it carries you through the whole course.

### Get the SDK and a key

Install the official SDK for your language:

```bash
pip install anthropic            # Python
npm install @anthropic-ai/sdk    # TypeScript / Node
```

Create an API key in the Claude Console and expose it as an **environment variable** — never paste it
into your code or commit it:

```bash
export ANTHROPIC_API_KEY="sk-ant-..."   # the SDK reads this automatically
```

### Your first call

The client picks up `ANTHROPIC_API_KEY` from the environment, so construction takes no arguments.

```python
import anthropic

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY

resp = client.messages.create(
    model="claude-opus-5",       # a current model ID, as of writing — verify against the docs
    max_tokens=1024,             # cap on the reply length; required
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(resp.content[0].text)
```

```typescript
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

const resp = await client.messages.create({
  model: "claude-opus-5",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Say hello in one sentence." }],
});
const first = resp.content[0];
console.log(first.type === "text" ? first.text : "");
```

`max_tokens` is **required** and caps the *output*; if the model hits it, the reply is cut off
mid-thought (you'll see it in the stop reason). Don't set it tiny by default.

### Anatomy of the response

The response is structured, not just a string:

```json
{
  "id": "msg_01...",
  "role": "assistant",
  "content": [{ "type": "text", "text": "Hello — it's nice to meet you!" }],
  "stop_reason": "end_turn",
  "usage": { "input_tokens": 14, "output_tokens": 11 }
}
```

- **`content`** is a *list of blocks*. A plain reply is one `text` block (`content[0].text`). Later,
  tool calls arrive here as `tool_use` blocks — which is why you index into `content` rather than
  expecting a bare string.
- **`stop_reason`** says *why* the model stopped: `end_turn` (finished naturally), `max_tokens` (hit
  your cap), or `tool_use` (it wants to call a tool — Lesson 5). Always check it before trusting the
  content.
- **`usage`** reports **tokens** — the chunks of text the model reads and writes (~4 characters each).
  Tokens are the unit of both cost and the context window, so keep an eye on them from day one.

### Roles and multi-turn

A conversation is a list alternating `user` and `assistant` messages. The API is **stateless**: it
remembers nothing between calls, so to continue a chat you append the model's reply and the next user
message and **resend the whole list**.

```python
messages = [{"role": "user", "content": "My name is Ada."}]
resp = client.messages.create(model="claude-opus-5", max_tokens=256, messages=messages)

messages.append({"role": "assistant", "content": resp.content})
messages.append({"role": "user", "content": "What's my name?"})
resp2 = client.messages.create(model="claude-opus-5", max_tokens=256, messages=messages)
# Only answers "Ada" because the earlier turn was resent — the server kept nothing.
```

# Key Terminology

- **Messages API** — the single endpoint (`/v1/messages`) you send a conversation to.
- **SDK** — the official client library that wraps the HTTP calls for your language.
- **API key** — your secret credential; store it in an environment variable, never in code.
- **Token** — a chunk of text (~4 characters) the model reads/writes; the unit of cost and context.
- **`max_tokens`** — the required cap on the reply's length.
- **Content block** — one item in the response's `content` list (e.g. a `text` or `tool_use` block).
- **Stop reason** — why the model stopped: `end_turn`, `max_tokens`, or `tool_use`.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Model | Most capable (e.g. Opus) | Cheapest/fastest (e.g. Haiku) | Match to task difficulty; start capable while prototyping, then measure whether a smaller model holds quality (Lesson 8). |
| `max_tokens` | Small | Large | Large enough for the full answer; too small truncates. Streaming (Lesson 8) lets you go large safely. |
| Key storage | Env var / secret manager | Hard-coded in source | Always the env var — hard-coded keys leak through version control. |

# Worked Example

Sending "What is 17 × 23? Reply with just the number." to `claude-opus-5` returns:

```json
{
  "content": [{ "type": "text", "text": "391" }],
  "stop_reason": "end_turn",
  "usage": { "input_tokens": 20, "output_tokens": 4 }
}
```

Read it as an engineer, not just a user: the answer is in `content[0].text`; `stop_reason: "end_turn"`
means the model finished on its own (not truncated); and `usage` tells you this cost 20 input + 4
output tokens. If `stop_reason` had been `"max_tokens"`, the "391" might have been cut off and you'd
retry with a higher cap.

# Real World Analogy

Calling the API is like **ordering at a coffee counter where the barista has no memory of you**. Each
time you order, you must repeat your *entire* order from the start ("a latte, oat milk, and the muffin
I mentioned"). The barista (the model) makes exactly what you asked and forgets you the moment you walk
away. That's why multi-turn chat means resending the whole conversation every call — and why "memory"
is something you'll have to build yourself (Lessons 7 and 12).

# Examples

## Example 1 — Basic: a single request

The Python and TypeScript snippets above are the whole "hello world": construct a client, call
`messages.create` with a model, `max_tokens`, and one user message, then read `content[0].text`.

**Why this works:** the client reads your key from the environment and the Messages API returns a
structured reply you index into — the same shape every later feature builds on.

## Example 2 — Real-world: a two-turn chat

The multi-turn snippet keeps a `messages` list, appends the assistant's reply and the next user turn,
and resends the whole list. The model can "remember" Ada's name only because the earlier turn is in
the list you sent.

**Why this works:** statelessness means the conversation lives in *your* list; sending it back is what
gives continuity.

## Example 3 — Pitfall: expecting the server to remember

A developer sends "My name is Ada," then in a *fresh* request sends only "What's my name?" — and the
model can't answer. Nothing was wrong with the model; the first turn was never resent, so it wasn't in
context.

**Why this bites:** the API is stateless. If a fact isn't in the `messages` you send, the model
doesn't have it.

# Common Mistakes

- **Hard-coding the API key.** It leaks through git history and logs. Use an environment variable or a
  secret manager.
- **Expecting memory between calls.** The server keeps nothing; resend the conversation.
- **Setting `max_tokens` too low.** The reply truncates and `stop_reason` becomes `max_tokens`.
- **Assuming `content` is a string.** It's a *list of blocks*; index into it and check block types.

# Best Practices

- Keep the key in the **environment**; construct the client with no arguments.
- **Check `stop_reason`** before using the content; handle `max_tokens` by retrying larger.
- Log **`usage`** from the start so cost never surprises you.
- Pin an explicit **model ID** and note it's current "as of writing"; verify it against the docs.

# Summary

- Everything routes through the **Messages API**: send a list of messages, get the next message back.
- Install the SDK, keep your **API key** in an environment variable, and construct the client with no
  arguments.
- A response has **content blocks**, a **stop reason**, and **usage** (tokens) — read all three.
- The API is **stateless**: continue a conversation by resending the whole `messages` list.

# Flash Cards

Q: Which single endpoint do Claude requests go through?
A: The Messages API — POST /v1/messages — with tools, structured output, and thinking all being features of that one request.

Q: Where should your API key live?
A: In an environment variable (like ANTHROPIC_API_KEY) or a secret manager — never hard-coded in source or committed to version control.

Q: What are the three things to read from a response?
A: The content blocks (the reply, e.g. content[0].text), the stop_reason (why it stopped), and usage (input/output tokens).

Q: What does a stop_reason of "max_tokens" mean?
A: The model hit your max_tokens cap and the output was cut off — you should raise the cap and retry.

Q: Why must you resend the whole conversation each call?
A: The API is stateless; it remembers nothing between requests, so any context you want the model to have must be in the messages you send.

Q: What is a token, roughly?
A: A chunk of text about four characters long; tokens are the unit of both cost and the context window.

# Exercises

### Easy
Install the SDK for your language, set `ANTHROPIC_API_KEY`, and run the "hello world" call. Print the
reply text, the `stop_reason`, and the `usage`.

### Medium
Write a small loop that reads lines from your terminal, appends each as a `user` message, calls the
model, appends the reply, and prints it — a minimal chat. Confirm the model can recall something you
said two turns earlier, and explain why.

### Challenging
Deliberately set `max_tokens: 5` and ask for a long answer. Inspect the `stop_reason` and the
truncated text, then raise the cap until the answer completes. Write two sentences on how you'd detect
and handle truncation in production code.

# Further Reading

- Anthropic — *Get started* (first API call): <https://docs.claude.com/en/docs/get-started>
- Anthropic — *Models overview*: <https://docs.claude.com/en/docs/about-claude/models/overview>
- Anthropic — *Pricing* (tokens and cost): <https://docs.claude.com/en/docs/about-claude/pricing>
- OpenAI — *API reference* (for contrast): <https://platform.openai.com/docs/>
