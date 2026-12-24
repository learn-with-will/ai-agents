---
slug: conversations
title: "Conversations"
topic: model-apis
kind: task
summary: "A model remembers nothing between requests: your code keeps the history and sends all of it every time, including the model's own replies."
goal: "Build a small chat loop that keeps the conversation history, sends it with every request and adds each reply unchanged."
requires: [model-requests]
youtube: hbNX_891qqo
youtubeLength: "2:43"
api: ["store=False", "previous_response_id"]
aliases: [roles-and-multi-turn, statelessness-and-history]
tags: [conversations, history, multi-turn, stateless, python]
related: [model-requests, the-agent-loop, context-window]
---
## Why you need it

A customer asks the café's assistant "Do you have oat milk?" and gets "Yes". Then: "Great, one latte with
it then. How much?" To answer, the assistant must know what "it" is. A person remembers the first question.
A model doesn't.

The model keeps nothing from one request to the next. If the second request holds only the second question,
the model has never heard of oat milk. Your code has to remember, and this lesson writes the small loop
that does it. The agent loop in chapter 5 works the same way.

## The history

> **Conversation history:** the list of everything said so far, which your code sends with every request.

The second request for the oat-milk customer holds three entries: the first question, the model's reply and
the new question. The model reads them all and answers the last one.

Your code tells the model who said what. In OpenAI's and Claude's requests, each message has a **role**:
`user` for the person and `assistant` for the model. Gemini uses step types, such as `user_input` and
`model_output`.

## The chat loop

Every version does the same three things: add the question to the history, send all of it, and add the
reply.

```python
# cafe/chat_gemini.py
from typing import Any
from google import genai

client = genai.Client()
history: list[Any] = []

while question := input("You: "):
    history.append({"type": "user_input", "content": [{"type": "text", "text": question}]})
    reply = client.interactions.create(
        model="gemini-helium", store=False, input=history,
        system_instruction="You answer questions for Corner Café's customers.",
    )
    history += [step.model_dump() for step in reply.steps or []]
    print("Café:", reply.output_text)
```

```python
# cafe/chat_ollama.py
from typing import Any
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")
history: list[Any] = []

while question := input("You: "):
    history.append({"role": "user", "content": question})
    reply = client.responses.create(
        model="qwen3:8b", store=False, input=history,
        instructions="You answer questions for Corner Café's customers.",
    )
    history += reply.output
    print("Café:", reply.output_text)
```

```python
# cafe/chat_openai.py
from typing import Any
from openai import OpenAI

client = OpenAI()
history: list[Any] = []

while question := input("You: "):
    history.append({"role": "user", "content": question})
    reply = client.responses.create(
        model="gpt-6.2-sol", store=False, input=history,
        instructions="You answer questions for Corner Café's customers.",
    )
    history += reply.output
    print("Café:", reply.output_text)
```

```python
# cafe/chat_claude.py
from typing import Any
import anthropic

client = anthropic.Anthropic()
history: list[Any] = []

while question := input("You: "):
    history.append({"role": "user", "content": question})
    reply = client.messages.create(
        model="claude-opus-5-6", max_tokens=16000, messages=history,
        system="You answer questions for Corner Café's customers.",
    )
    history.append({"role": "assistant", "content": reply.content})
    print("Café:", "".join(b.text for b in reply.content if b.type == "text"))
```

`history` is created before the loop, so it survives from one question to the next. An empty line ends the
chat. The instructions aren't part of the history, so each request sends them again.

The line after the request adds the **whole** reply. It can hold reasoning items next to the text, and
later also tool calls. All three hosted providers ask you to send those back as they came.

`store=False` tells Google and OpenAI not to keep the conversation on their side. The last section
explains what happens without it.

## Try it

Run the file for your provider and ask the two oat-milk questions. Here is a run with `qwen3:8b`,
shortened:

```text
You: Do you have oat milk?
Café: Yes, we do have oat milk available! [...]
You: Great, one latte with it then. How much?
Café: Our oat milk lattes typically range from **$4.50 to $5.50** [...]
```

The model understood what "it" was, because the first question came along in the history. But the answers
are made up. Nobody told the model whether the café has oat milk, and Corner Café's latte costs €3.50. It
guessed something that sounds right. Lesson 3.1 tells the assistant not to guess, and chapter 4 gives it
the real menu.

Then try this: comment out the line that adds the reply to the history, and ask the same two questions.
The model now sees two questions and no answer. Compare what it says.

## The history grows

Each request repeats everything before it. The tenth question carries nine earlier questions and nine
answers, so every request reads more tokens than the last. For a short chat that hardly matters. An agent
also adds tool calls and results on every step, so its history grows much faster. Chapter 8 shows how to
keep it small.

## Histories stored by the provider

Some providers can keep the history for you. You then send only the new message and the id of the previous
reply:

| Provider | Stored history |
|---|---|
| Gemini | `previous_interaction_id` |
| OpenAI | `previous_response_id` or a conversation |
| Ollama | not supported |

Gemini and OpenAI store replies by default. OpenAI keeps them for 30 days unless they belong to a conversation.
Claude's Messages API is stateless by default, so you send the history yourself.

Storage saves you some code, but the conversation then lives at one provider. This course keeps the
history itself. That way it works with every provider, and you can see and change what the model reads.

## Common mistakes

- Sending only the latest question. The model then answers without the context.
- Saving only the text of the reply. Add the whole reply, because later requests may need its other items.
- Sharing one history between customers. Each customer needs their own, or one person's order shows up in
  another's chat.
- Believing a confident answer. A model that has no menu will still name a price.

## Recap

- A model keeps nothing between requests, so your code sends the whole history each time.
- Add the user's message, send everything, then add the whole reply.
- Instructions are sent with every request too.
- The history grows with every turn, and so do the requests.
- Gemini and OpenAI can store the history for you. This course keeps its own.

Next, lesson 2.4 looks at choosing a model and how much it should think.

Sources, checked 22 December 2026:
[Gemini Interactions API](https://ai.google.dev/gemini-api/docs/interactions-overview),
[OpenAI conversation state](https://developers.openai.com/api/docs/guides/conversation-state),
[Claude messages](https://platform.claude.com/docs/en/build-with-claude/working-with-messages),
[Ollama](https://docs.ollama.com/api/openai-compatibility).
