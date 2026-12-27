---
slug: parallelization
title: "Parallelization"
topic: workflows
kind: task
summary: "Run independent model calls at the same time: split a job into separate checks, or ask one question several ways and take the majority."
goal: "Run several model calls at once with threads, combine their results in code, and choose between splitting the work and voting."
requires: [routing, parallel-tool-calls]
youtube: q1WrSRH62Mo
youtubeLength: "2:40"
api: ["ThreadPoolExecutor"]
tags: [workflows, parallelization, voting, python]
related: [routing, orchestrator-workers, parallel-tool-calls, llm-as-a-judge]
---
## Why you need it

Every review of the café should be checked for three things. Does it mention an allergic reaction? Does it complain about the staff? Does it
mention hygiene? One prompt with all three questions can work, but then a single answer has to get everything right. Three separate calls, one
after another, take three times as long.

They don't depend on each other, so they can run at the same time.

> **Parallelization:** a workflow in which several model calls run at the same time and your code combines the results.

## Two kinds

| Kind | At the café |
|---|---|
| Sectioning: split the work | three different checks on one review |
| Voting: repeat the work | one question asked three ways, and the majority decides |

Anthropic's [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) uses these names.

This is different from parallel tool calls in lesson 5.2. There, the model asked for several tools in one reply. Here, your code decides which calls
to make.

## The code

`ThreadPoolExecutor` from lesson 5.2 also works for model calls. While one call waits for its answer, the others can go ahead:

```python
# cafe/reviews.py (part 1 of 2)
from concurrent.futures import ThreadPoolExecutor
from pydantic import BaseModel, ConfigDict
from cafe.llm import parse


class YesNo(BaseModel):
    model_config = ConfigDict(extra="forbid")
    yes: bool


CHECKS = {
    "allergy": "Does this café review mention an allergic reaction or an allergen?",
    "staff": "Does this café review complain about a member of staff?",
    "hygiene": "Does this café review mention dirt, hygiene or cleanliness?",
}
PHRASINGS = [
    "Should the café's owner reply to this review today?",
    "Is this review serious enough that the owner should answer it in person today?",
    "Would leaving this review unanswered today harm the café?",
]
```

The questions run together, and code combines the answers:

```python
# cafe/reviews.py (part 2 of 2)
def ask_all(questions: list[str], review: str) -> list[bool]:
    """Every question in its own request, all at the same time, answers in order."""
    with ThreadPoolExecutor() as pool:
        return list(pool.map(lambda q: parse(review, YesNo, q, small=True).yes, questions))


def section(review: str) -> dict[str, bool]:
    return dict(zip(CHECKS, ask_all(list(CHECKS.values()), review)))


def needs_reply(review: str) -> bool:
    return sum(ask_all(PHRASINGS, review)) >= 2  # the majority of three
```

`ask_all` sends each question in its own request and returns the answers in the same order. `section` puts the names back. `needs_reply` counts the
votes.

The three phrasings ask the same thing in different words. Asking the identical question three times would give you less, because the model tends to
repeat itself. The majority is a choice too. For allergies, you might act on a single yes.

## Try it

```python
# try_reviews.py
import time
from cafe.reviews import CHECKS, ask_all, needs_reply, section

review = ("Lovely scones, but the waiter laughed when I asked about nuts, "
          "and I had a reaction after the cake.")
print(section(review))
print("needs a reply:", needs_reply(review))
start = time.time()
for question in CHECKS.values():
    ask_all([question], review)
one_by_one = time.time() - start
start = time.time()
section(review)
print(f"one after another {one_by_one:.1f} s, together {time.time() - start:.1f} s")
```

With `qwen3:8b`:

```text
{'allergy': True, 'staff': True, 'hygiene': False}
needs a reply: True
one after another 12.4 s, together 16.3 s
```

The two checks that found something are right: the review mentions both an allergy and the staff. Running them together saved no time here. We have one graphics card, and Ollama handled one request at a time.

With a hosted model, calls that run together take about as long as the slowest one. Keep an eye on the number, though. Each call counts toward your
rate limit (lesson 2.5), and `ThreadPoolExecutor(max_workers=3)` caps how many run at once.

## Common mistakes

- Running calls together when one needs the other's answer. That is a chain (lesson 13.1).
- Sending too many at once and hitting the rate limit.
- Voting with three identical prompts.
- Asking a model to count votes. Your code can do that.
- Paying for three calls when one gives the same quality. Compare first.

## Recap

- Parallelization runs independent calls at the same time and combines the results in code.
- Sectioning splits a job into separate checks. Voting asks one question several times.
- Threads are enough for a few calls, and they return the answers in order.
- Limit how many calls run at once.

Next, lesson 13.4 lets a model decide what the parts are.
