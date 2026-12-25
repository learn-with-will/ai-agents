---
slug: prompt-chaining
title: "Prompt chaining"
topic: workflows
kind: task
summary: "Split a job with fixed steps into several model calls, with checks in code between them: the café's weekly newsletter as a chain."
goal: "Build a chain in which each model call does one easier job, check each result in code, and retry once or stop when a check fails."
requires: [workflows-and-agents, structured-outputs]
youtube: 1zOyJZNELko
youtubeLength: "2:27"
api: ["complete()", "parse()"]
tags: [workflows, prompt-chaining, gates, newsletter]
related: [workflows-and-agents, routing, evaluator-optimizer, self-correction]
---
## Why you need it

Every Monday the café sends a newsletter with the new item, the week's special and any event. You could ask a model for all of it at once. Usually
that works. When it doesn't, the special is missing or the text is twice as long as it should be, and you have to start again from the beginning.

The steps of this job never change, so your code can run them one at a time and check each result.

> **Prompt chaining:** a workflow in which each model call works on the result of the one before, in an order that your code sets.

The name and the other patterns in this chapter come from Anthropic's
[Building effective agents](https://www.anthropic.com/engineering/building-effective-agents). They work with any model.

## The pattern

> **Gate:** a check in code between two steps that decides whether the chain may continue.

```flow
@steps
notes: This week's news @primary
outline: Call 1 | outline, 3 sections
gate1: Gate | 3 sections, has the special @amber
draft: Call 2 | the newsletter
gate2: Gate | under 150 words @amber
done: Newsletter @green
notes -> outline
= Step 1 writes only an outline.
outline -> gate1
= Code checks the outline. One retry if it fails.
gate1 -> draft: passed
= Step 2 writes the newsletter from the outline.
draft -> gate2
gate2 -> done: passed
= Code counts the words. A third call shortens it only if needed.
```

Each call has an easier job than the whole. In return you make more calls, and they run one after another, so it takes longer.

## A helper for one call

Every pattern in this chapter sends single requests. Two small functions save repeating the details:

```python
# cafe/llm.py
from typing import TypeVar
from pydantic import BaseModel
from cafe.config import get_model

T = TypeVar("T", bound=BaseModel)


def complete(prompt: str, system: str = "Be brief.", small: bool = False) -> str:
    """One request: a prompt in, the finished text out."""
    reply = get_model(small).reply(system, [prompt], [])
    if reply.stop != "answer":
        raise RuntimeError(f"no finished answer: {reply.stop}")
    return reply.text.strip()


def parse(prompt: str, kind: type[T], system: str = "Be brief.", small: bool = False) -> T:
    """One request: a prompt in, an object of your Pydantic class out."""
    reply = get_model(small).reply(system, [prompt], [], schema=kind.model_json_schema())
    if reply.stop != "answer":
        raise RuntimeError(f"no finished answer: {reply.stop}")
    return kind.model_validate_json(reply.text)
```

`complete` returns text and refuses a reply that was cut off. `parse` returns an object of a Pydantic class (lesson 7.1). `small=True` picks the
smaller model from `config.py`, for easy jobs.

## The chain

```python
# cafe/newsletter.py (part 1 of 2)
from cafe.llm import complete

WRITER = "You write Corner Café's weekly email newsletter: warm, plain, no exclamation marks."


def outline(news: str) -> str:
    return complete("Write an outline for this week's newsletter: exactly three sections, "
                    f"one line each, starting with '- '. Nothing else.\n\nNews:\n{news}", WRITER)


def outline_problems(text: str, special: str) -> list[str]:
    lines = [line for line in text.splitlines() if line.startswith("- ")]
    problems = [] if len(lines) == 3 else [f"needs 3 sections, has {len(lines)}"]
    if special.lower() not in text.lower():
        problems.append(f"doesn't mention the special, {special}")
    return problems
```

The chain puts the steps and the gates together:

```python
# cafe/newsletter.py (part 2 of 2)
def newsletter(news: str, special: str) -> str:
    plan = outline(news)  # step 1
    problems = outline_problems(plan, special)  # gate
    print("gate 1:", problems or "passed")
    if problems:
        plan = outline(f"{news}\nFix these: {'; '.join(problems)}")
        if problems := outline_problems(plan, special):
            raise ValueError(f"the outline still fails: {problems}")
    draft = complete(f"Write the newsletter from this outline, under 150 words.\n\n{plan}"
                     f"\n\nNews:\n{news}", WRITER)  # step 2
    print("gate 2:", len(draft.split()), "words")  # gate
    if len(draft.split()) > 150:
        draft = complete(f"Shorten this to under 150 words:\n\n{draft}", WRITER)
    return draft
```

The gates are plain code, so they cost nothing and always give the same answer. If the outline fails, the chain asks once more and names the
problems. If it fails again, the program stops. A missing newsletter is better than a wrong one.

## Try it

```python
# try_newsletter.py
from cafe.newsletter import newsletter

news = "Vegan wrap is new. Special: pumpkin scones. Live music on Friday at 18:00."
print(newsletter(news, "pumpkin scones"))
```

With `qwen3:8b`:

```text
gate 1: passed
gate 2: 77 words
Hi there,

We’re excited to share a few updates. Our new vegan wrap is now available—crafted with fresh ingredients and free from animal products.

This week’s special is pumpkin scones, baked to perfection and ideal with a cup of coffee.

Join us Friday at 18:00 for live music. The session is free and open to all.

Thank you for being part of our community. We look forward to seeing you soon.

Warm regards,
The Corner Café Team
```

Both gates passed, and the text has the right length. Read it as the café's owner would, though. "The session is free and open to all" isn't in the news. The model made it up. Gates only find what they check for, so a person should read the newsletter before it goes out.

Now remove the special from the news and run it again. The first gate should catch that.

## Common mistakes

- Chaining a job whose steps change from one time to the next. Use routing (lesson 13.2) or an agent.
- Asking a model to check something code can count.
- Retrying without an end. Once is enough, and then a person should look.
- Passing everything along. Give each call only what its own step needs.

## Recap

- Prompt chaining runs fixed steps in order, and each call works on the last result.
- Gates check the results in code. A failed gate leads to one retry or stops the chain.
- You trade time for calls that are easier to get right and easier to fix.
- Use it when you know the steps in advance.

Next, lesson 13.2 sends each message to the right place.
