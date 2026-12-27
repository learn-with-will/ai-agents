---
slug: eval-metrics
title: "Eval metrics"
topic: evals
kind: concept
summary: "The numbers an eval reports: success rate, steps and cost, and pass@k compared with pass^k for agents that have to be right every time."
goal: "Choose numbers for an agent eval, calculate pass@k and pass^k from repeated trials, and explain why customers need the second one."
requires: [test-sets, loop-limits]
youtube: 5aMBnBxFuNs
youtubeLength: "2:51"
api: ["pass_at_k()", "pass_hat_k()"]
aliases: [eval-metrics-for-agents]
tags: [evals, metrics, reliability, pass-k]
related: [test-sets, agent-evals, project-order-assistant-eval, agent-costs]
---
## Why you need it

Run the 20 cases once, and 19 pass. Run them again, and 18 pass. Is the agent good? Did it get worse? The runs differ because the agent takes a different way each time.

You need numbers that you can compare from one version to the next, and one of them matters most for an agent that serves customers.

## How often it succeeds

The most important number is the share of trials that passed every check. Report it for each case as well as in total. "93 percent" hides the fact that one case fails every time.

A few more numbers show how the agent got there:

| Number | What it can reveal |
|---|---|
| Steps per task | an agent that goes in circles |
| Tokens per task | runs that get expensive |
| Time per task | customers who wait |
| Calls that break a rule | a tool used where it mustn't be |

An agent that still passes but now needs eight steps where it used to need three has become slower and more expensive.

## One success or all of them

If you run each case several times, two numbers sum up the trials. The paper on [τ-bench](https://arxiv.org/abs/2406.12045) uses both:

> **pass@k:** the chance that at least one of k trials succeeds.

> **pass^k:** the chance that all k trials succeed. Read it as "pass hat k".

pass@k suits work where a person picks the best of several drafts, or where a test finds the good one. A customer has no such choice. Each customer gets one try, and the next customer gets another. For them, only an agent that is right every time is good enough, and that is what pass^k measures.

The two move in opposite directions as k grows. If a case succeeds in 75 percent of the trials, the chance of three successes in a row is 0.75 × 0.75 × 0.75, or about 42 percent.

You can estimate both from n trials of which c passed:

```python
# cafe/metrics.py
from math import comb


def pass_at_k(n: int, c: int, k: int) -> float:
    """Chance that at least one of k trials succeeds, from c successes in n trials."""
    return 1 - comb(n - c, k) / comb(n, k)


def pass_hat_k(n: int, c: int, k: int) -> float:
    """Chance that all k trials succeed (pass^k), from c successes in n trials."""
    return comb(c, k) / comb(n, k)


def summary(passes: list[int], n: int, k: int) -> str:
    at_k = sum(pass_at_k(n, c, k) for c in passes) / len(passes)
    hat_k = sum(pass_hat_k(n, c, k) for c in passes) / len(passes)
    first = sum(c / n for c in passes) / len(passes)
    return f"pass@1 {first:.0%}   pass@{k} {at_k:.0%}   pass^{k} {hat_k:.0%}"
```

`comb(n, k)` counts the ways to choose k things out of n. `summary` averages over all the cases. pass@1 is the plain success rate.

## Try it

```python
# try_metrics.py
from cafe.metrics import pass_at_k, pass_hat_k

for successes in (4, 3, 2):
    print(f"{successes} of 4 trials passed:  pass@3 {pass_at_k(4, successes, 3):.0%}   "
          f"pass^3 {pass_hat_k(4, successes, 3):.0%}")
```

```text
4 of 4 trials passed:  pass@3 100%   pass^3 100%
3 of 4 trials passed:  pass@3 100%   pass^3 25%
2 of 4 trials passed:  pass@3 100%   pass^3 0%
```

With one failure in four trials, pass@3 still says 100 percent. pass^3 falls to 25 percent. For the order assistant, the second number is the honest one.

> **You might think:** "It passed every case once, so it's reliable."
>
> **Actually:** the authors of τ-bench found that even the best agents of 2024 were inconsistent. In the shop tasks, their chance of succeeding eight times in a row was below 25 percent.

## Small numbers

Three trials for each of 20 cases is a small sample. If the success rate moves from 93 to 90 percent, that may be chance. Look at which cases changed, and run those more often. A case that used to pass every time and now fails twice is a clear signal.

## Common mistakes

- Running each case once.
- Reporting pass@k for an agent that serves customers. It hides inconsistency.
- Showing only the total.
- Ignoring steps and tokens.
- Reading meaning into small changes.

## Recap

- The success rate is the share of trials with the right result. Report it in total and for each case.
- Steps, tokens and time show how the agent got there.
- pass@k asks whether at least one of k trials succeeds. pass^k asks whether all of them do.
- For customers, pass^k is the number that counts.
- With few trials, small changes can be chance.

Next, lesson 17.4 judges what code can't.
