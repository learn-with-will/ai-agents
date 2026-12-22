---
slug: routing
title: "Routing"
topic: workflows
kind: task
summary: "Sort each customer message with a small, fast model and send it to the prompt or agent made for that kind: orders, complaints, questions."
goal: "Build a router that labels messages with a small model and a fixed list of labels, and sends each one to the function made for it."
requires: [prompt-chaining, model-choice]
api: ["classify", "ROUTES"]
aliases: [routing-and-classification]
tags: [workflows, routing, classification, small-models]
related: [prompt-chaining, workflows-and-agents, cost-levers, project-order-assistant]
---
## Why you need it

Everything arrives through the same form on the café's website: "Two flat whites for 9am", "My latte was cold and nobody said sorry", "Are you open
on Boxing Day?" An order needs the order assistant and its tools. A complaint needs an apology and no promises. A question needs facts.

One prompt for all three gets long, and each time you improve one part, you risk making another worse.

> **Routing:** a workflow in which a first step sorts the input, and your code sends it to the prompt, tool or agent made for that kind.

## Sort with a small model

Sorting is easy, and it runs on every message. So it's a job for a small, fast model. All the hosted providers have one, and their own pages
recommend it for work like this:

| Provider | Small model used here |
|---|---|
| [Gemini](https://ai.google.dev/gemini-api/docs/models) | `gemini-3.5-flash-lite` |
| [OpenAI](https://developers.openai.com/api/docs/models) | `gpt-6-luna` |
| [Claude](https://platform.claude.com/docs/en/models/overview) | `claude-haiku-5-5` |

They are the second name of each pair in `cafe/config.py`. On your own computer, you can use the same local model for both.

```python
# cafe/router.py (part 1 of 2)
from collections.abc import Callable
from typing import Literal
from pydantic import BaseModel, ConfigDict
from cafe.llm import complete, parse

SORTER = ("You sort messages sent to Corner Café. order = wants to buy something now; "
          "complaint = unhappy with something that happened; question = asks for "
          "information; other = anything else.")


class Sorted(BaseModel):
    model_config = ConfigDict(extra="forbid")
    label: Literal["order", "complaint", "question", "other"]


def classify(message: str) -> str:
    return parse(message, Sorted, SORTER, small=True).label
```

`Literal` lists the allowed labels, so structured outputs keep the model to those four. The instructions define each one. Without definitions,
"question" and "other" would overlap, and the results would vary.

## The routes

The routes are a dictionary from a label to a function:

```python
# cafe/router.py (part 2 of 2)
def to_staff(message: str) -> str:
    return "Thanks for your message. A member of staff will reply today."


def answer_complaint(message: str) -> str:
    return complete(message, "Reply to a café customer's complaint: apologise, name the "
                    "problem, no promises of refunds, under 60 words.")


ROUTES: dict[str, Callable[[str], str]] = {
    "order": to_staff,  # the order assistant takes over here (project 5.5)
    "question": to_staff,  # the knowledge assistant takes over here (lesson 10.5)
    "complaint": answer_complaint, "other": to_staff}


def handle(message: str) -> tuple[str, str]:
    label = classify(message)
    return label, ROUTES[label](message)
```

You can now improve the complaint prompt without touching anything else. The replies use the larger model, because writing a good answer is harder
than sorting.

## Try it

```python
# try_router.py
from cafe.router import classify, handle

for message in ["Two flat whites for 9am, please.", "Are you open on Boxing Day?",
                "Do you sell gift cards? Also my tea was cold!", "asdfgh"]:
    print(f"{classify(message):9} <- {message}")
print(handle("My latte was cold and nobody said sorry."))
```

With `qwen3:8b`:

```text
order     <- Two flat whites for 9am, please.
question  <- Are you open on Boxing Day?
question  <- Do you sell gift cards? Also my tea was cold!
other     <- asdfgh
('complaint', 'We’re sorry your latte was cold. Our barista didn’t check the temperature properly. We’ll ensure this doesn’t happen again. Thank you for your feedback.')
```

The third message has two parts, and the label "question" covers only the first. Nobody will deal with the cold tea. You could allow several labels for one message, or tell the router that a complaint always wins.

The reply to the complaint has a problem too. "Our barista didn't check the temperature properly" is an invention. The model doesn't know why the latte was cold. Add a rule to that branch's instructions: don't give reasons that you don't know.

> **You might think:** "Routing is only for models."
>
> **Actually:** if a rule in code can sort the messages, use it. A form with a "What is this about?" menu needs no model at all.

## Common mistakes

- Using the largest model to sort.
- Labels without definitions.
- Forgetting messages that fit two labels. Decide whether they go to a person or to both branches.
- Having no "other". Something will always arrive that fits nothing.
- Never measuring how often the label is right. Keep a list of messages with the correct label (chapter 17).

## Recap

- Routing sorts an input and sends it to a branch made for it.
- Each branch can be improved on its own.
- A small model is usually enough for sorting, with a fixed list of labels and a definition for each.
- Plan for mixed messages, and send what fits nowhere to a person.

Next, lesson 13.3 runs several calls at the same time.

The pattern is described in Anthropic's [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents).
