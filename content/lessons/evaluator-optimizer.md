---
slug: evaluator-optimizer
title: "Evaluator-optimizer"
topic: workflows
kind: task
summary: "One model call writes, another checks the result against clear criteria and sends it back with feedback, until it passes or a round limit is hit."
goal: "Build a writer and an evaluator for replies to bad reviews, loop on the evaluator's feedback with a round limit, and add code checks where they fit."
requires: [prompt-chaining, self-correction]
api: ["reply_to_review()", "PASS"]
tags: [workflows, evaluator-optimizer, reviews, feedback]
related: [self-correction, prompt-chaining, llm-as-a-judge, agent-evals]
---
## Why you need it

> **Key idea:** some qualities can't be **computed**, but they can be checked.

A bad review arrives: "My latte was cold and nobody said sorry. Never again." The owner wants a
reply posted today, and a good one has to do several things at once: apologise, name what actually
went wrong, offer to talk, and promise nothing the café can't give (no "your next coffee is on us",
which the owner doesn't want). It should also be short.

Lesson 12.4 checked a quote with code, because totals can be computed. Whether a reply "names the
customer's actual problem" can't. But a second model call, given clear criteria, can check it, and
can say what to change. That's the last workflow pattern in Anthropic's *Building effective agents*.

## The pattern

> **Key idea:** a **writer** and an **evaluator** take turns until the criteria are met.

The guide's definition: "one LLM call generates a response while another provides evaluation and
feedback in a loop." It's "particularly effective when we have clear evaluation criteria, and when
iterative refinement provides measurable value", and it names "two signs of good fit": "first, that
LLM responses can be demonstrably improved when a human articulates their feedback; and second, that
the LLM can provide such feedback."

Replies to reviews pass both tests. Feedback like "you didn't mention the cold latte" clearly makes a
reply better, and it's the kind of feedback a model can give if it has the criteria in front of it.

| Role | Its job |
|---|---|
| Writer | write the reply; rewrite it from feedback |
| Evaluator | check the criteria; say PASS or what to fix |
| Your code | run the rounds, check length, stop |

## The criteria

> **Key idea:** the evaluator is only as good as its **criteria**.

Both prompts carry the same rules. The writer is told what a good reply does; the evaluator is told
to check exactly those points, one by one, and to answer in a fixed way so code can read the result:

```python
# cafe/review_reply.py (part 1 of 2)
from cafe.llm import complete

WRITER = ("You reply to bad reviews for Corner Café's owner: apologise, name the "
          "customer's actual problem, offer to talk in person, no refunds or free "
          "food, under 80 words.")
EVALUATOR = ("You check a café's reply to a bad review. Criteria: 1. apologises; 2. names "
             "the customer's actual problem; 3. offers no refund or free food; 4. under "
             "80 words. Reply PASS if all are met; otherwise list what to fix.")
```

Numbered criteria make the feedback specific ("2. Doesn't name the problem"), and specific feedback is
what the writer can act on. "Is this reply good?" would get a vague answer and a vague rewrite.

## The loop

> **Key idea:** the loop ends on a pass or a **limit**, never on "until it's perfect".

```python
# cafe/review_reply.py (part 2 of 2)
def write(review: str, feedback: str = "") -> str:
    extra = f"\n\nFix this in your new version:\n{feedback}" if feedback else ""
    return complete(f"Review:\n{review}{extra}", system=WRITER)


def reply_to_review(review: str, rounds: int = 3) -> tuple[str, bool]:
    reply = write(review)
    for _ in range(rounds):
        verdict = complete(f"Review:\n{review}\n\nReply:\n{reply}", system=EVALUATOR)
        too_long = len(reply.split()) >= 80
        if verdict.strip() == "PASS" and not too_long:
            return reply, True
        reply = write(review, verdict + ("\nIt has 80 words or more." if too_long else ""))
    return reply, False  # the owner reads it before it's posted
```

Two choices keep it honest. **Length is checked in code too**: counting words is code's job (lesson
13.1), so the evaluator's opinion on length never decides alone. And **a failed run says so**:
`reply_to_review` returns `False` with the last attempt, and the café's rule is that the owner reads
any reply that didn't pass before it's posted.

## Try it

```python
# try_review_reply.py
from cafe.review_reply import reply_to_review

reply, passed = reply_to_review("My latte was cold and nobody said sorry. Never again.")
print(passed, reply)
```

One run with the stand-in model. Its replies were scripted: a first draft that breaks two criteria,
the evaluator's feedback, a second draft and a PASS. The round-trip itself is the café's code at work:

```text
draft 1:   We're so sorry! Please come back and your next coffee is on us.
verdict 1: 2. Doesn't name the problem (a cold latte, no apology). 3. Offers free food.
draft 2:   We're sorry your latte was cold and nobody apologised. That isn't how we want anyone
           treated. Please ask for me, Anna, next time you're in.
verdict 2: PASS
result:    True, 25 words, 4 requests
```

The second draft received the evaluator's words after "Fix this in your new version:", which is
how feedback reaches the writer. Four requests for one reply: worth it for a public answer to an
unhappy customer, too much for a thank-you note.

> **You might think:** "If one model wrote it, asking the same model to check it is pointless."
>
> **Actually:** lesson 12.4 showed that a model checking its own work *without new information* often
> fails. Here the evaluator gets something new: explicit criteria, and a separate call whose only job
> is to check them. Chapter 17 shows how to test whether an evaluator agrees with a human.

## Common mistakes

- **Vague criteria.** "Is it good?" gets vague feedback. Number the criteria and check them one by one.
- **No round limit.** Two models can disagree forever; stop after a few rounds and hand over to a
  person.
- **Letting the evaluator check what code can.** Word counts, banned phrases and required names are
  code checks.
- **Posting a reply that never passed.** Mark it, and have a person read it first.

## Recap

- Evaluator-optimizer: one call writes, another checks against criteria and gives feedback, in a loop.
- It fits when feedback clearly improves the result and a model can give that feedback.
- Give both calls the same numbered criteria, and a fixed way to say PASS.
- Check in code whatever code can check, and cap the rounds.
- Replies that never pass go to a person, not to the customer.

**You now know all five workflow patterns.** Next, chapter 14 moves from workflows to teams of agents,
starting with lesson 14.1 on multi-agent systems.
