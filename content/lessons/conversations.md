---
slug: conversations
title: "Conversations"
topic: model-apis
kind: task
summary: "Claude remembers nothing between requests: your code keeps the history and sends all of it every time, in alternating user and assistant turns."
goal: "Build a small chat loop that keeps the conversation history, sends it with every request, and stores Claude's replies unchanged."
requires: [model-requests]
api: ["messages=history", "role: assistant"]
aliases: [roles-and-multi-turn, statelessness-and-history]
tags: [conversations, history, multi-turn, stateless, python]
related: [model-requests, the-agent-loop, context-window]
---
## Why you need it

> **Key idea:** to Claude, every request is a **fresh** start.

A customer asks the café's assistant "Do you have oat milk?" and gets "Yes". Then: "Great, one
latte with it then. How much?" To answer, the assistant must know what "it" is. A person remembers
the first question. Claude doesn't.

Anthropic's documentation says it directly: "By default, the Messages API is stateless, so you send
the full conversation history with each request." Stateless means the API keeps nothing from one
request to the next. If the second request holds only the second question, Claude has never heard
of oat milk.

So remembering is your code's job. This lesson writes the small loop that does it, and the agent
loop in lesson 5.1 is built the same way.

## Turns and roles

> **Key idea:** a conversation is a list of **turns** that alternate between user and assistant.

Each item in `messages` is one turn with a `role`:

| Role | Who wrote it |
|---|---|
| `user` | the person (and later, your tool results) |
| `assistant` | Claude, or text you write in Claude's place |

The models are trained on turns that alternate. The API reference adds that "consecutive `user` or
`assistant` turns in your request will be combined into a single turn". So two user messages in a
row don't fail; they merge. Keep the pattern clean anyway: user, assistant, user, assistant, ending
on the user turn Claude should answer.

The second request for the oat-milk customer therefore holds three turns:

```json
[
  { "role": "user", "content": "Do you have oat milk?" },
  { "role": "assistant", "content": [{ "type": "text", "text": "Yes, ..." }] },
  { "role": "user", "content": "Great, one latte with it then. How much?" }
]
```

The middle turn is Claude's previous reply, sent back. The API doesn't check that Claude really
wrote it; the docs note that earlier assistant messages "don't have to come from Claude". That is
handy for tests, and a reason never to put customer-editable text there.

## The chat loop

> **Key idea:** append the user's message, send everything, then **append** Claude's reply.

```python
# cafe/chat.py
import anthropic
from anthropic.types import MessageParam

client = anthropic.Anthropic()
history: list[MessageParam] = []

while True:
    question = input("You: ")
    if not question:
        break
    history.append({"role": "user", "content": question})
    reply = client.messages.create(
        model="claude-opus-5-5",
        max_tokens=16000,
        system="You answer questions for Corner Café's customers.",
        messages=history,
    )
    history.append({"role": "assistant", "content": reply.content})
    answer = "".join(b.text for b in reply.content if b.type == "text")
    print(f"Café: {answer}  [{len(history)} messages so far]")
```

Three details matter:

- **`history` lives outside the loop**, so it survives from one question to the next. An empty
  line ends the chat.
- **The whole reply goes back, unchanged.** The docs say to add "the response's `content`" as the
  assistant turn and "keep it unchanged". It can hold thinking blocks (and, from chapter 4, tool
  calls) that must go back as they came. Only the printed `answer` is cut down to the text.
- **`system` is sent every time.** It isn't part of `messages`, so it isn't in the history; each
  request carries it again.

## Try it

Run `python cafe/chat.py` and ask the two oat-milk questions. Here is a run against this course's
test setup. The `[… messages so far]` counts and the requests come from the code; Claude's answers
are only examples, and the real wording will differ:

```text
You: Do you have oat milk?
Café: Yes, we have oat milk for every coffee.  [2 messages so far]
You: Great, one latte with it then. How much?
Café: A latte with oat milk, then. It's 3.50 euros.  [4 messages so far]
You:
```

The first request sent one message; the second sent three (user, assistant, user). Then try:

- Comment out the line that appends Claude's reply, and ask the same two questions. The second
  answer can no longer use "oat milk", because Claude never sees its own first reply.
- Ask five questions and watch the count grow by two each time.

## History that grows

> **Key idea:** every turn makes the **next** request bigger.

Because each request resends everything, the tenth question carries the nine before it and their
answers. Each request reads more input tokens than the last, so it costs more and takes a little
longer. For a short chat that doesn't matter. For an agent, which adds tool calls and tool results
on every step, it matters a lot: a long-running agent can fill its context window, the most text a
model can take in at once.

Chapter 8 deals with this: trimming, summarizing and clearing old content. For now, know that the
history is yours to manage, because the API keeps none of it.

## Common mistakes

- **Sending only the latest question.** Claude then answers without context. Always send the full
  history.
- **Saving only the text of Claude's reply.** Append `reply.content` unchanged; dropping thinking
  blocks or tool calls breaks later requests.
- **Ending with an assistant turn by accident.** The last message should be the user turn Claude is
  to answer. On current models, a final assistant message for Claude to continue is rejected with a
  400 error.
- **Keeping one history for everyone.** Each customer needs their own list, or one customer's
  order shows up in another's chat.

## Recap

- The Messages API is stateless: your code keeps the conversation and sends all of it each time.
- `messages` alternates `user` and `assistant` turns and ends on the user turn to answer.
- Append the user's message, send, then append Claude's whole reply unchanged.
- `system` is sent with every request; it isn't part of the history.
- History grows with every turn, so requests get bigger; chapter 8 manages that.

**You now know how a conversation is kept.** Next, lesson 2.4 looks at choosing a model, and at how much Claude thinks before it answers.
