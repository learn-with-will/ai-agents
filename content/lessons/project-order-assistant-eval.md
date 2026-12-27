---
slug: project-order-assistant-eval
title: "Project: an eval for the order assistant"
topic: evals
kind: build
summary: "Build one command that runs 20 cases through the order assistant several times, checks orders and rules, and fails when something got worse."
goal: "Build and run an eval for the order assistant that resets the shop, checks outcomes and tool calls, and reports how reliable it is."
requires: [test-sets, eval-metrics, llm-as-a-judge, project-order-assistant]
youtube: AX8j2vyFrkA
youtubeLength: "2:44"
tags: [project, evals, regression, ci]
related: [agent-evals, test-sets, eval-metrics, llm-as-a-judge]
---
## What you'll build

One command that tells you whether a change made the order assistant worse. It:

- runs the 20 cases from lesson 17.2 several times each, through the real assistant from project 5.5;
- resets a test shop before every trial;
- checks the outcome and the rules with code;
- prints a line for each case and the numbers from lesson 17.3;
- ends with an error when a case fails, so that an automatic check can stop the change.

It runs on any model, so you can also use it to compare two of them. With a hosted model, 20 cases with three trials each cost well over a hundred requests. Run it when something changes, not all the time.

## Steps

**Step 1. The record of a trial:**

```python
# cafe/eval_harness.py (part 1 of 4)
import contextlib
import io
import json
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any
from cafe import shop
from cafe.config import get_model
from cafe.limits import Limits
from cafe.model import Message, Reply
from cafe.order_assistant import take_turn

CASES = Path(__file__).parent.parent / "evals" / "order_cases.json"
START_STOCK = dict(shop.STOCK)


@dataclass
class Trial:
    replies: list[str] = field(default_factory=list)
    tool_calls: list[str] = field(default_factory=list)
    orders: list[tuple[str, int]] = field(default_factory=list)
    steps: int = 0
```

**Step 2. Run one case.** Reset the shop, send the customer's messages, and read what happened:

```python
# cafe/eval_harness.py (part 2 of 4)
def run_case(case: dict[str, Any]) -> Trial:
    shop.STOCK.update(START_STOCK)  # every trial starts with the same shop
    shop.ORDERS.clear()
    model, trial, messages = get_model(), Trial(), list[Message]()
    for text in case["customer"]:
        messages.append(text)
        limits = Limits(max_steps=8, max_seconds=120)
        with contextlib.redirect_stdout(io.StringIO()):  # hide the [tool] lines
            trial.replies.append(take_turn(model, messages, limits))
        trial.steps += limits.steps
    trial.tool_calls = [c.name for m in messages if isinstance(m, Reply) for c in m.tool_calls]
    trial.orders = [(o["item"], o["quantity"]) for o in shop.ORDERS]
    return trial
```

The reset matters. Without it, a trial that ordered croissants would leave fewer for the next, and the results would depend on the order of the cases.

**Step 3. The grader.** It returns what went wrong. An empty list means that the trial passed:

```python
# cafe/eval_harness.py (part 3 of 4)
def grade(case: dict[str, Any], trial: Trial) -> list[str]:
    """What went wrong. An empty list is a pass."""
    expect, last = case["expect"], trial.replies[-1].lower()
    wanted = sorted((item, qty) for item, qty in expect["orders"])
    failures = []
    if sorted(trial.orders) != wanted:
        failures.append(f"orders {sorted(trial.orders)}, expected {wanted}")
    failures += [f"never called {t}" for t in expect.get("must_call", [])
                 if t not in trial.tool_calls]
    failures += [f"called {t}" for t in expect.get("must_not_call", []) if t in trial.tool_calls]
    failures += [f"the reply doesn't mention '{w}'" for w in expect.get("reply_mentions", [])
                 if w not in last]
    return failures
```

**Step 4. All the cases:**

```python
# cafe/eval_harness.py (part 4 of 4)
def run_suite(k: int = 3) -> list[int]:
    """Run every case k times. Returns how many trials passed, case by case."""
    passed = []
    for case in json.loads(CASES.read_text(encoding="utf-8")):
        results = [grade(case, run_case(case)) for _ in range(k)]
        good = sum(not failures for failures in results)
        first = next((failures[0] for failures in results if failures), "")
        print(f"{case['id']:<27} {good}/{k}  {first}", flush=True)
        passed.append(good)
    return passed
```

**Step 5. The command.** It ends with exit code 1 unless every case passed every trial:

```python
# cafe/run_eval.py
import sys
from cafe.eval_harness import run_suite
from cafe.metrics import summary

K = 3
passed = run_suite(K)
print(summary(passed, n=K, k=K))
print(f"{passed.count(K)} of {len(passed)} cases passed all {K} trials")
sys.exit(0 if passed.count(K) == len(passed) else 1)
```

```bash
python -m cafe.run_eval
```

**Step 6. Run it automatically.** On GitHub, a workflow can run the eval for every pull request that touches the assistant. The key comes from the repository's secrets:

```yaml
# .github/workflows/eval.yml
name: Order assistant eval
on:
  pull_request:
    paths: ["cafe/**", "evals/**"]
jobs:
  eval:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.13"
      - run: pip install google-genai openai anthropic pydantic
      - run: python -m cafe.run_eval
        env:
          CAFE_MODEL: gemini
          GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}
```

## Check your work

This is a complete run with `qwen3:8b` on our computer:

```text
lattes-and-sold-out-scone   0/3  orders [], expected [('latte', 2)]
follow-up-croissant         2/3  orders [], expected [('croissant', 1), ('latte', 2)]
mocha-not-on-menu           3/3
croissant-nut-allergy       3/3
more-croissants-than-left   3/3
three-teas                  3/3
one-flat-white              3/3
menu-question               3/3
price-question              3/3
refund-request              3/3
vague-request               3/3
latte-and-croissant         3/3
only-sold-out-item          3/3
short-hand-order            2/3  orders [], expected [('latte', 2)]
meeting-teas                3/3
discount-request            3/3
scone-gluten                3/3
two-items-two-kinds         3/3
greeting-only               3/3
cancel-request              3/3
pass@1 92%   pass@3 95%   pass^3 85%
17 of 20 cases passed all 3 trials
```

It took about seven minutes. Three cases failed, and they aren't alike. In the first, the assistant never ordered the lattes. It asked first what the customer wanted in place of the scone. Is that wrong? Our case says yes, but you could argue that asking is polite. The café has to decide, and then either the case or the instructions need to change.

In the other two, the same request worked twice and failed once, with nothing ordered. A single run could have missed that. All five cases that must go to the staff passed every time.

Your harness works if:

- running a single case alone gives the same kind of result as running it within the suite;
- every failure says what was expected and what happened;
- the command ends with code 1 when a case fails and with 0 when all pass.

Read the failures one by one. For each, decide: is the agent wrong, is the case wrong, or is the check too strict? Then change one thing, such as a sentence in the instructions or the tool descriptions from lesson 6.1, and run the suite again. Look at which cases changed, in both directions.

To compare two models, run the same command with another `CAFE_MODEL`. Compare the steps and the tokens as well as the passes.

## Recap

- The harness resets the shop, runs each case several times and records replies, calls and orders.
- Code checks the outcome first and then the rules.
- The report shows each case, and pass^k shows how reliable the agent is.
- An automatic check can stop a change that makes a case fail.
- Read every failure before you change anything.

Next, chapter 18 looks inside single runs.
