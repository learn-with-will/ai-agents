---
slug: routing
title: "Routing"
topic: workflows
kind: task
summary: "Sort each customer message with a small, fast model and send it to the prompt or agent made for that kind: orders, complaints, questions."
goal: "Build a router that labels messages with Claude Haiku 5.5, checks the label in code, and sends each message to the handler made for it."
requires: [prompt-chaining, models-and-effort]
api: ["claude-haiku-5-5", "thinking: disabled"]
aliases: [routing-and-classification]
tags: [workflows, routing, classification, haiku]
related: [prompt-chaining, workflows-and-agents, cost-levers, project-order-assistant]
---
## Why you need it

> **Key idea:** one prompt tuned for every kind of message is tuned for **none** of them.

The café's website form brings in everything: "Two flat whites for 9am", "My latte was cold and
nobody said sorry", "Are you open on Boxing Day?". Each needs something different. Orders need the
order assistant and its tools. Complaints need a careful apology and no promises. Questions need
facts. One giant prompt that handles all three keeps getting worse at one when you improve another.

Lesson 1.2 sketched the answer: a first step that labels the message, then a branch per label. This
lesson builds it.

## The pattern

> **Key idea:** **classify** first, then hand over to a specialist.

Anthropic's *Building effective agents* describes it: "Routing classifies an input and directs it to
a specialized followup task. This workflow allows for separation of concerns, and building more
specialized prompts. Without this workflow, optimizing for one kind of input can hurt performance on
other inputs."

It fits, the guide says, when there are "distinct categories that are better handled separately, and
where classification can be handled accurately". Its first example is the café's case almost word for
word: "Directing different types of customer service queries ... into different downstream processes,
prompts, and tools."

| Label | Where it goes |
|---|---|
| order | the order assistant (project 5.5) |
| complaint | an apology prompt |
| question | an answer prompt (chapter 10 adds documents) |
| other | a member of staff |

## A small model for sorting

> **Key idea:** sorting is a small job, so give it a **small**, fast model.

Labelling a message doesn't need the most capable model, and it runs on every single message. Claude
Haiku 5.5 is the model for this. Anthropic's models overview (as of December 2026) describes it as
being "For high-volume, latency-sensitive tasks such as classification, extraction, and routing" and
lists its latency as "Fastest". It also costs far less per token than Opus.

Two more settings make the call small. Thinking can be turned off: the thinking docs say Claude Haiku
5.5 "accepts `thinking: {type: "disabled"}` at effort `high` or below". And the reply is one word, so
`max_tokens` can be tiny. (With thinking on, thinking counts toward `max_tokens`, and a tiny cap
would cut it off; lesson 2.4.)

```python
# cafe/router.py
from cafe.llm import client

LABELS = ("order", "complaint", "question", "other")
SORTER = ("You sort messages sent to Corner Café. Reply with one word: order, "
          "complaint, question or other. order = wants to buy something now; "
          "complaint = unhappy with something that happened; question = asks for "
          "information; other = anything else.")


def classify(message: str) -> str:
    response = client.messages.create(
        model="claude-haiku-5-5", max_tokens=10, system=SORTER,
        messages=[{"role": "user", "content": message}],
        thinking={"type": "disabled"}, output_config={"effort": "low"})
    label = "".join(b.text for b in response.content if b.type == "text")
    label = label.strip().lower().rstrip(".")
    return label if label in LABELS else "other"
```

The last two lines are the gate from lesson 13.1: tidy the reply, and accept only a known label.
Anything else becomes `"other"`, which goes to a person. Chapter 7's structured outputs can make the
model return only allowed values; the check in code stays useful either way.

## The branches

> **Key idea:** the routes are a plain **dictionary** from label to function.

```python
# cafe/routes.py
from collections.abc import Callable
from cafe.llm import complete
from cafe.router import classify

def to_staff(message: str) -> str:
    return "Thanks for your message. A member of staff will reply today."

def answer_complaint(message: str) -> str:
    return complete(message, system="Reply to a café customer's complaint: apologise, "
                    "name the problem, no promises of refunds, under 80 words.")

def answer_question(message: str) -> str:
    return complete(message, system="Answer questions about Corner Café briefly. If you "
                    "don't know the answer, say a member of staff will reply.")

ROUTES: dict[str, Callable[[str], str]] = {
    "order": to_staff,  # the order assistant takes over here (project 5.5)
    "complaint": answer_complaint, "question": answer_question, "other": to_staff}

def handle(message: str) -> tuple[str, str]:
    label = classify(message)
    return label, ROUTES[label](message)
```

Each branch can now be improved on its own: a better complaint prompt can't break question answers.
The branches use the bigger default model, because writing a good reply is harder than sorting.

## Try it

```python
# try_router.py
from cafe.router import classify

for message in ["Two flat whites for 9am, please.",
                "My latte was cold and nobody said sorry.",
                "Are you open on Boxing Day?",
                "Do you sell gift cards? Also my tea was cold!",
                "asdfgh"]:
    print(f"{classify(message):9} <- {message}")
```

One run with the stand-in model. Its replies were scripted, including a tidy-up case ("Complaint.")
and a reply that isn't a label ("unclear"); what `classify` made of them is real output:

```text
order     <- Two flat whites for 9am, please.
complaint <- My latte was cold and nobody said sorry.
question  <- Are you open on Boxing Day?
question  <- Do you sell gift cards? Also my tea was cold!
other     <- asdfgh
```

Look at the fourth message: a question *and* a complaint, and a router picks one label. The cold tea
would be lost. Mixed messages are common, so decide what happens to them: route them to a person, or
let the sorter return several labels and run several branches.

## Common mistakes

- **Using the biggest model to sort.** Sorting runs on every message; a small, fast model keeps it
  cheap and quick.
- **Trusting the label blindly.** Check it against the allowed list and send anything else to a
  person.
- **Ignoring mixed messages.** One label per message drops the second request; handle them on purpose.
- **Vague categories.** Define each label in the prompt, as `SORTER` does, or the borders between
  them blur.

## Recap

- Routing classifies an input and sends it to a branch built for that kind of input.
- It keeps prompts separate, so improving one branch can't hurt another.
- A small, fast model with thinking off and a tiny `max_tokens` sorts cheaply; check its label in code.
- The branches are a dictionary from label to handler; unknown labels go to a person.
- Plan for messages that belong to two categories.

**You now know how to route messages to the right handler.** Next, lesson 13.3 runs independent calls
at the same time: parallelization.
