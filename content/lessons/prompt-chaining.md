---
slug: prompt-chaining
title: "Prompt chaining"
topic: workflows
kind: task
summary: "Split a job into fixed steps, one model call each, with checks in code between them: the café's weekly newsletter as a chain with gates."
goal: "Build a prompt chain where each model call does one easier job, check each result with code (a gate), and retry or stop when a check fails."
requires: [workflows-and-agents, messages-api, models-and-effort]
api: ["complete()", "output_config.effort"]
tags: [workflows, prompt-chaining, gates, newsletter]
related: [workflows-and-agents, routing, evaluator-optimizer, self-correction]
---
## Why you need it

> **Key idea:** one prompt doing four jobs does each of them **worse**.

Every Monday the café's owner sends a newsletter: the new menu item, the week's special, any event.
Asking a model for the whole thing in one go ("write our newsletter from these notes, three
sections, mention the special, under 200 words") usually works. When it doesn't, you can't tell which
part failed, and you can't fix one part without rerunning everything.

The first workflow pattern in Anthropic's *Building effective agents* (lesson 1.2) handles this:
**prompt chaining**. The steps are known in advance, so your code runs them in order, one model
call per step, and checks each result before the next step starts.

## The pattern

> **Key idea:** each call gets an **easier** job, and code checks the hand-offs.

The guide defines it: "Prompt chaining decomposes a task into a sequence of steps, where each LLM
call processes the output of the previous one. You can add programmatic checks (see 'gate' in the
diagram below) on any intermediate steps to ensure that the process is still on track."

A **gate** is one of those checks: ordinary code that decides whether the chain may continue. The
guide says when chaining fits: when "the task can be easily and cleanly decomposed into fixed
subtasks", and it names the price: "The main goal is to trade off latency for higher accuracy, by
making each LLM call an easier task." Its own examples include "Writing an outline of a document,
checking that the outline meets certain criteria, then writing the document based on the outline."
That's the café's newsletter.

```flow
@steps
notes: This week's news @primary
outline: Call 1 | outline, 3 sections
gate1: Gate | 3 sections, has the special @amber
draft: Call 2 | the newsletter
gate2: Gate | under 200 words @amber
done: Newsletter @green
notes -> outline
= Step 1 writes only an outline.
outline -> gate1
= Code checks the outline; one retry with the problems if it fails.
gate1 -> draft: passed
= Step 2 writes the newsletter from the outline.
draft -> gate2
gate2 -> done: passed
= Code counts the words; a third call shortens it only if needed.
```

## A helper for one call

> **Key idea:** workflows make many **single** calls, so wrap one call in a function.

Every pattern in this chapter sends one prompt and wants one text back. This helper does that, and
refuses to return a reply that was cut off:

```python
# cafe/llm.py
from typing import Literal
import anthropic

client = anthropic.Anthropic()
Effort = Literal["low", "medium", "high", "xhigh", "max"]


def complete(prompt: str, system: str = "", model: str = "claude-opus-5-5",
             effort: Effort = "medium", max_tokens: int = 4000) -> str:
    """One model call: a prompt in, the reply's text out."""
    response = client.messages.create(
        model=model, max_tokens=max_tokens, system=system,
        messages=[{"role": "user", "content": prompt}],
        output_config={"effort": effort})
    if response.stop_reason != "end_turn":
        raise RuntimeError(f"stopped early: {response.stop_reason}")
    return "".join(b.text for b in response.content if b.type == "text")
```

`effort` defaults to `"medium"`, which is Claude Opus 5.5's own default (lesson 2.4); later lessons
lower it for small jobs.

## The steps and the gates

> **Key idea:** a gate is plain **code**, so it's fast, free and never argues.

```python
# cafe/newsletter.py
from cafe.llm import complete

WRITER = "You write Corner Café's weekly email newsletter: warm, plain, no exclamation marks."


def outline(news: str) -> str:
    return complete(f"Write an outline for this week's newsletter: exactly three "
                    f"sections, one line each, starting with '- '.\n\nNews:\n{news}",
                    system=WRITER)


def outline_problems(text: str, special: str) -> list[str]:
    lines = [l for l in text.splitlines() if l.startswith("- ")]
    problems = []
    if len(lines) != 3:
        problems.append(f"needs 3 sections, has {len(lines)}")
    if special.lower() not in text.lower():
        problems.append(f"doesn't mention the special, {special}")
    return problems
```

The chain runs the steps in order. A failed gate gets one retry, with the problems added to the
prompt; a second failure stops the chain instead of sending a bad newsletter:

```python
# cafe/newsletter_chain.py
from cafe.llm import complete
from cafe.newsletter import WRITER, outline, outline_problems


def newsletter(news: str, special: str) -> str:
    plan = outline(news)                             # step 1: outline
    problems = outline_problems(plan, special)       # gate: plain code
    if problems:
        plan = outline(news + "\nFix these: " + "; ".join(problems))
        if outline_problems(plan, special):
            raise ValueError(f"outline still fails: {outline_problems(plan, special)}")
    draft = complete(f"Write the newsletter from this outline, under 200 words."
                     f"\n\nOutline:\n{plan}\n\nNews:\n{news}", system=WRITER)  # step 2
    if len(draft.split()) > 200:                     # gate: plain code
        draft = complete(f"Shorten this to under 200 words:\n\n{draft}",
                         system=WRITER)              # step 3, only if needed
    return draft
```

## Try it

```python
# try_newsletter.py
from cafe.newsletter_chain import newsletter

news = "Vegan wrap is new. Special: pumpkin scones. Live music Friday. Holiday hours."
print(newsletter(news, "pumpkin scones"))
```

One run with the stand-in model, scripted so that the first outline forgets the special and the first
draft is too long. The gate results and request list come from the café's code:

```text
gate: ["doesn't mention the special, pumpkin scones"]
gate: passed
requests: 4 | final draft words: 180
1 Write an outline for this week's newsletter: exactly three sections, o
2 Write an outline for this week's newsletter: exactly three sections, o
3 Write the newsletter from this outline, under 200 words.  Outline: - N
4 Shorten this to under 200 words:  word word word word word word word w
```

The chain made four calls instead of one: that's the latency the guide trades for accuracy. On a
good week it makes two, because both gates pass the first time.

## Common mistakes

- **Chaining a job that isn't fixed.** If the steps depend on what you find, use an agent or routing
  instead (lesson 13.2).
- **Gates that use a model when code would do.** Counting sections and words is code's job.
- **Retrying forever.** One retry with the problems named, then stop and tell a person.
- **Passing more than the next step needs.** Each call should get its input and nothing else, so it
  stays an easy job.

## Recap

- Prompt chaining runs fixed steps in order, each model call working on the last one's output.
- Gates are checks in code between steps; a failed gate retries once or stops the chain.
- Chaining trades latency (more calls) for accuracy (easier calls), in the guide's own words.
- A small `complete()` helper wraps one call and refuses replies that were cut off.
- Use it when the steps are known in advance; otherwise, look at the next patterns.

**You now know how to chain prompts with gates.** Next, lesson 13.2 sends each message down the
branch made for it: routing.
