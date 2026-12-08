---
slug: parallelization
title: "Parallelization"
topic: workflows
kind: task
summary: "Run independent model calls at the same time: sectioning splits one job into separate checks, voting asks several times and takes the majority."
goal: "Run several model calls at once with the async client and asyncio, combine their results in code, and choose between sectioning and voting."
requires: [routing, parallel-tool-calls]
api: ["AsyncAnthropic", "asyncio.gather"]
tags: [workflows, parallelization, asyncio, voting]
related: [routing, orchestrator-workers, parallel-tool-calls, llm-as-a-judge]
---
## Why you need it

> **Key idea:** calls that don't depend on each other shouldn't **wait** for each other.

Every review the café gets should be checked for three things: does it mention an allergic
reaction (someone must call the customer today), does it complain about staff (the manager should
know), and does it mention hygiene (that's urgent too). One prompt could ask all three questions at
once, but each answer would get only part of the model's attention. Three separate calls, one after
another, triple the waiting.

There's a third option: three separate calls, all at the same time. That's the next pattern in
Anthropic's *Building effective agents*: **parallelization**.

## Two kinds

> **Key idea:** **sectioning** splits the work; **voting** repeats it.

The guide defines it: "LLMs can sometimes work simultaneously on a task and have their outputs
aggregated programmatically." It comes in two variations:

- **Sectioning:** "Breaking a task into independent subtasks run in parallel."
- **Voting:** "Running the same task multiple times to get diverse outputs."

And it says why separate calls help: "For complex tasks with multiple considerations, LLMs generally
perform better when each consideration is handled by a separate LLM call, allowing focused attention
on each specific aspect." Its voting example is a close match for the café: "Evaluating whether a
given piece of content is inappropriate, with multiple prompts evaluating different aspects or
requiring different vote thresholds".

| Variation | At the café |
|---|---|
| Sectioning | three different checks on one review |
| Voting | one question, asked three ways, majority wins |

Don't confuse this with lesson 5.2. There, *Claude* asked for several tools in one reply. Here,
*your code* decides in advance which calls to make, which keeps it a workflow (lesson 1.2).

## The async client

> **Key idea:** `asyncio.gather` starts several calls and **waits** for all of them together.

The SDK has an async version of the client, `AsyncAnthropic`, whose calls you `await`. Python's
`asyncio.gather` takes several of those calls, runs them at the same time, and returns their results
in the order you passed them in. One small function asks a yes-or-no question about a review:

```python
# cafe/review_checks.py
import anthropic

aclient = anthropic.AsyncAnthropic()


async def ask(question: str, review: str) -> bool:
    response = await aclient.messages.create(
        model="claude-haiku-5-5", max_tokens=10, system=question + " Answer yes or no.",
        messages=[{"role": "user", "content": review}],
        thinking={"type": "disabled"}, output_config={"effort": "low"})
    answer = "".join(b.text for b in response.content if b.type == "text")
    return answer.strip().lower().startswith("yes")
```

A yes-or-no check is a small job, so it uses the same small, fast set-up as the router in lesson
13.2: Claude Haiku 5.5, thinking off, a tiny `max_tokens`.

## Sectioning

> **Key idea:** each check gets its **own** call and its own focus.

```python
# cafe/review_section.py
import asyncio
from cafe.review_checks import ask

CHECKS = {
    "allergy": "Does this café review mention an allergic reaction or an allergen?",
    "staff": "Does this café review complain about a member of staff?",
    "hygiene": "Does this café review mention dirt, hygiene or cleanliness?",
}


async def section(review: str) -> dict[str, bool]:
    answers = await asyncio.gather(*(ask(q, review) for q in CHECKS.values()))
    return dict(zip(CHECKS, answers))
```

The results come back in the same order as `CHECKS`, so `zip` pairs each name with its answer. The
combining step is plain code: here, a dictionary the café's dashboard can show.

## Voting

> **Key idea:** a decision that matters gets **several** opinions, and code counts them.

Whether the owner must reply to a review today is a judgement call. One answer could go either way,
so ask the question three ways and take the majority:

```python
# cafe/review_vote.py
import asyncio
from cafe.review_checks import ask

PHRASINGS = [
    "Should the café's owner reply to this review today?",
    "Is this review serious enough that the owner should answer it personally today?",
    "Would leaving this review unanswered today harm the café?",
]


async def needs_reply(review: str) -> bool:
    votes = await asyncio.gather(*(ask(p, review) for p in PHRASINGS))
    return sum(votes) >= 2  # the majority of three
```

Different phrasings make the votes more independent than three identical calls. The threshold is
yours to choose: for allergy reports, one "yes" out of three might be enough to act.

## Try it

```python
# try_review_checks.py
import asyncio
from cafe.review_section import section
from cafe.review_vote import needs_reply

review = ("Lovely scones, but the waiter laughed when I asked about nuts, "
          "and I had a reaction after the cake.")
print(asyncio.run(section(review)))
print("needs a reply:", asyncio.run(needs_reply(review)))
```

One run with an async stand-in model. Each of its replies was scripted and made to take 0.5 seconds,
standing in for the model's time. The timings show that the three calls overlapped:

```text
{'allergy': True, 'staff': True, 'hygiene': False}
3 checks took 0.6 s with 0.5 s per reply
needs a reply: True
3 votes took 0.5 s; requests so far: 6
```

Run one after another, the same checks would have taken about 1.5 seconds. Real calls take longer
and vary more, but the saving works the same way: the total is about as long as the slowest call.

## Common mistakes

- **Parallel calls that depend on each other.** If call B needs call A's answer, run them in order
  (lesson 13.1).
- **Too many calls at once.** Every call counts toward your rate limits (lesson 2.5); chapter 20 shows
  how to cap concurrency.
- **Voting with the same prompt three times.** Vary the phrasing, so the votes aren't three copies of
  one opinion.
- **Combining results with another model call when code would do.** Counting votes and merging
  answers is code's job.

## Recap

- Parallelization runs independent calls at the same time and combines the results in code.
- Sectioning splits a job into separate checks, each with its own focus.
- Voting asks the same question several times, ideally in different words, and counts the answers.
- `AsyncAnthropic` and `asyncio.gather` run the calls together and return results in order.
- Your code chooses the calls in advance, which keeps this a workflow, not an agent.

**You now know how to run model calls in parallel.** Next, lesson 13.4 lets a model decide what the
sub-tasks are: orchestrator-workers.
