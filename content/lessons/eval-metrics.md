---
slug: eval-metrics
title: "Eval metrics"
topic: evals
kind: concept
summary: "The numbers an agent eval reports: task success, tool-call checks, steps and cost per task, and pass@k versus pass^k for agents that must work every time."
goal: "Choose metrics for an agent eval, compute pass@k and pass^k from repeated trials, and explain why a customer-facing agent needs pass^k."
requires: [test-sets, loop-limits]
api: ["pass_at_k()", "pass_hat_k()"]
aliases: [eval-metrics-for-agents]
tags: [evals, metrics, reliability, pass-k]
related: [test-sets, agent-evals, project-order-assistant-eval, agent-costs]
---
## Why you need it

> **Key idea:** "it passed" means little until you know **how often**.

The café's test set from lesson 17.2 has 20 cases. Run it once and 19 pass. Good? Run it again and
18 pass; a third time, 19 again. Each run tells a slightly different story, because the agent takes
different paths each time (lesson 17.1).

An eval needs numbers that hold still enough to compare one prompt with the next. This lesson covers
the ones worth tracking, and one that matters most for an agent that talks to customers.

## Task success

> **Key idea:** the headline number is the share of trials whose **outcome** was right.

The first metric is the simplest: of all trials, how many passed every check? It answers "how often
does the café end up with the right orders?", which is what the owner cares about.

Report it per case as well as overall. "93% overall" hides that one case fails every time; a table
of cases shows it at once (project 17.5 prints one).

For tasks with several parts, the post on agent evals suggests **partial credit**: "A support agent
that correctly identifies the problem and verifies the customer but fails to process a refund is
meaningfully better than one that fails immediately." The café's cases are short, so each simply
passes or fails, but a catering quote (project 14.5) could earn points per correct line.

## Supporting numbers

> **Key idea:** track **how** the agent got there too: steps, tools, time and tokens.

Success alone can hide a problem. An agent that still passes but now takes eight steps instead of
three is slower and costs more. Alongside success, an eval can record per trial:

| Metric | What it catches |
|---|---|
| Tool-call checks | forbidden or missing tools |
| Steps per task | an agent going in circles |
| Tokens per task | a run getting expensive |
| Time per task | customers kept waiting |

The `Limits` object from lesson 5.3 already counts steps and tokens, so a harness can read them
from it; the café's harness records the steps. Chapter 19 turns tokens into money.

## pass@k

> **Key idea:** pass@k asks whether **at least one** of k tries works.

When you run each case several times, two metrics summarize the trials. The first comes from code
generation. The τ-bench paper (Yao et al., 2024) defines it as "the chance that at least one out of
k i.i.d. task trials is successful". In plain words: give the agent k tries, keep the best.

That fits jobs where a person picks a good answer from several, or where a test checks each try. As
the post on agent evals puts it, "As k increases, pass@k score rises: more 'shots on goal' means
higher odds of at least 1 success."

## pass^k

> **Key idea:** pass^k asks whether **all** k tries work, which is what a customer experiences.

A customer doesn't get several tries to choose from. Each customer gets one try, and the next
customer gets another. What matters is whether the agent gets it right *every* time. The τ-bench
paper introduced **pass^k** ("pass hat k") for this: the chance that all k trials succeed. The
paper's motivation: "real-world agent tasks requiring reliability and consistency like customer
service".

The two pull in opposite directions as k grows. The post's example: an agent with a 75% success rate
per trial, run 3 times, passes all three with probability (0.75)³, about 42%.

From real trials you count successes instead of knowing the rate. With n trials of which c passed,
the τ-bench paper gives unbiased estimates: pass^k is C(c, k) / C(n, k), and pass@k is
1 − C(n − c, k) / C(n, k), where C(n, k) counts the ways to choose k of n. Python's `math.comb`
computes it:

```python
# cafe/metrics.py (part 1 of 2)
from math import comb


def pass_at_k(n: int, c: int, k: int) -> float:
    """Chance that at least one of k trials succeeds, from c successes in n trials."""
    return 1 - comb(n - c, k) / comb(n, k)


def pass_hat_k(n: int, c: int, k: int) -> float:
    """Chance that all k trials succeed (pass^k), from c successes in n trials."""
    return comb(c, k) / comb(n, k)
```

Try it on the post's example and on a case run four times:

```python
# try_metrics.py
from cafe.metrics import pass_at_k, pass_hat_k

print(f"75% per trial, 3 trials all pass: {0.75 ** 3:.0%}")
for successes in (4, 3, 2):
    print(f"{successes} of 4 trials passed:  "
          f"pass@3 {pass_at_k(4, successes, 3):.0%}   pass^3 {pass_hat_k(4, successes, 3):.0%}")
```

```text
75% per trial, 3 trials all pass: 42%
4 of 4 trials passed:  pass@3 100%   pass^3 100%
3 of 4 trials passed:  pass@3 100%   pass^3 25%
2 of 4 trials passed:  pass@3 100%   pass^3 0%
```

One failure in four leaves pass@3 at 100% but drops pass^3 to 25%. For the order assistant, that
second number is the honest one: on some fraction of days, some customer gets the wrong order.

The suite reports both, averaged over the cases, with a small helper:

```python
# cafe/metrics.py (part 2 of 2)
def summary(passes: list[int], n: int, k: int) -> str:
    at_k = sum(pass_at_k(n, c, k) for c in passes) / len(passes)
    hat_k = sum(pass_hat_k(n, c, k) for c in passes) / len(passes)
    first = sum(c / n for c in passes) / len(passes)
    return f"pass@1 {first:.0%}   pass@{k} {at_k:.0%}   pass^{k} {hat_k:.0%}"
```

`passes` holds the number of passing trials per case. pass@1 is plain task success.

> **You might think:** "Our agent passed every case once, so it's reliable."
>
> **Actually:** one pass per case is pass@1 from a single sample. The τ-bench paper (2024) found
> state-of-the-art agents such as GPT-4o "quite inconsistent", with "pass^8 <25% in retail".

## Common mistakes

- **One run per case.** A single trial can't show consistency; run each case several times.
- **Reporting pass@k for a customer-facing agent.** It flatters inconsistency; use pass^k.
- **Only an overall percentage.** Show results per case so a case that always fails stands out.
- **Ignoring steps and tokens.** A passing agent that doubled its steps got slower and pricier.

## Recap

- Task success is the share of trials with the right outcome; report it overall and per case.
- Steps, tokens, time and tool checks show how the agent got there.
- pass@k: at least one of k trials succeeds; it rises with k.
- pass^k: all k trials succeed; it falls with k, and it's what customers experience.
- Estimate both from n trials with c successes using the τ-bench formulas.

**You now know which numbers to track.** Next, lesson 17.4 grades what code can't: the tone of a
reply, with a model as the judge.
