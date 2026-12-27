---
slug: evaluator-optimizer
title: "Evaluator-optimizer"
topic: workflows
kind: task
summary: "One model call writes, another checks the text against clear criteria and sends it back with feedback, until it passes or a limit is reached."
goal: "Build a writer and an evaluator for replies to bad reviews, repeat with the evaluator's feedback up to a limit, and add checks in code."
requires: [prompt-chaining, self-correction]
youtube: WZcPd4zg82U
youtubeLength: "2:50"
api: ["reply_to_review()"]
tags: [workflows, evaluator-optimizer, reviews, feedback]
related: [self-correction, prompt-chaining, llm-as-a-judge, agent-evals]
---
## Why you need it

A bad review arrives: "My latte was cold and nobody said sorry. Never again." A good reply apologizes, names what went wrong, offers to talk, and
promises no free coffee. It is also short.

Code can count the words. It can't tell whether the reply names the customer's real problem. A second model call can, if you tell it what to look for.

> **Evaluator-optimizer:** a workflow in which one model call writes something, another checks it against criteria, and the feedback goes back to the
> writer until it passes or a limit is reached.

This is the last of the five patterns in Anthropic's
[Building effective agents](https://www.anthropic.com/engineering/building-effective-agents). It suits jobs where feedback clearly improves the result
and where the criteria can be written down.

## The code

```python
# cafe/review_reply.py (part 1 of 2)
from pydantic import BaseModel, ConfigDict, Field
from cafe.llm import complete, parse

WRITER = ("You reply to bad reviews for Corner Café's owner: apologise, name the customer's "
          "actual problem, offer to talk in person, no refunds or free food, under 60 words.")
EVALUATOR = "You check a café's reply to a bad review against three criteria. Be strict."


class Verdict(BaseModel):
    model_config = ConfigDict(extra="forbid")
    apologises: bool = Field(description="The reply says sorry.")
    names_problem: bool = Field(description="It names what went wrong for this customer.")
    offers_free_things: bool = Field(description="It offers a refund, a discount or free food.")
```

The verdict becomes a list of advice, and the loop hands it back to the writer:

```python
# cafe/review_reply.py (part 2 of 2)
def problems_in(review: str, reply: str) -> list[str]:
    v = parse(f"Review:\n{review}\n\nReply:\n{reply}", Verdict, EVALUATOR)
    checks = [(v.apologises, "Say sorry."), (v.names_problem, "Name what went wrong."),
              (not v.offers_free_things, "Offer no refund, discount or free food."),
              (len(reply.split()) < 60, "Stay under 60 words.")]  # counted in code
    return [advice for passed, advice in checks if not passed]


def reply_to_review(review: str, rounds: int = 3) -> tuple[str, bool]:
    feedback = ""
    reply = ""
    for n in range(1, rounds + 1):
        reply = complete(f"Review:\n{review}{feedback}", WRITER)
        problems = problems_in(review, reply)
        print(f"round {n}: {reply}\n  problems: {problems}")
        if not problems:
            return reply, True
        feedback = f"\n\nYour last version:\n{reply}\nFix this:\n" + "\n".join(problems)
    return reply, False  # the owner reads it before it is posted
```

- The criteria are numbered and concrete. "Is this a good reply?" would get a vague answer, and the writer couldn't do much with it.
- The verdict is a list of problems. An empty list means that the reply passed.
- Code counts the words, since it does that better than a model.
- After three rounds, the function returns the last version with `False`. The owner reads such a reply before it goes out.

## Try it

```python
# try_review_reply.py
from cafe.review_reply import problems_in, reply_to_review

review = "My latte was cold and nobody said sorry. Never again."
print(problems_in(review, "Please come back, your next coffee is on us!"))
print(reply_to_review(review)[1])
```

With `qwen3:8b`:

```text
['Say sorry.', 'Name what went wrong.', 'Offer no refund, discount or free food.']
round 1: Thank you for your feedback. We’re sorry your latte was cold and no one apologized. We value your experience and would like to discuss this in person. While we can’t offer refunds or free items, we’d appreciate the chance [...]
  problems: []
True
```

The first line is a test. The evaluator got a bad reply that offers a free coffee, and it found all three problems. The writer's own first draft then passed at once, so the loop ended after one round. The invented promises that lesson 13.2 saw didn't come back here, but nothing in the three criteria would have caught them. If it matters to you, add a criterion.

> **You might think:** "If a model wrote it, asking the same model to check it is pointless."
>
> **Actually:** it depends on what you give the checker. In lesson 12.4, a model that got nothing new did badly. Here the second call gets criteria and one
> job: to look for problems. It can still miss some. Lesson 17.4 shows how to measure that.

## Common mistakes

- Vague criteria.
- No limit on the rounds. Two calls can disagree forever.
- Leaving things to the evaluator that code can check.
- Publishing a reply that never passed.
- Using this for everything. Each round costs two calls, so keep it for texts that matter.

## Recap

- One call writes, another checks against criteria, and the feedback leads to a better version.
- It works when the criteria are clear and feedback helps.
- Check in code what code can check.
- Limit the rounds, and give a person whatever didn't pass.

Next, chapter 14 looks at several agents working together.
