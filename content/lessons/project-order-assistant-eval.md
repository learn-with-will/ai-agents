---
slug: project-order-assistant-eval
title: "Project: an eval for the order assistant"
topic: evals
kind: build
summary: "Build a regression eval for the café's order assistant: 20 cases, a test shop reset per trial, code graders, an optional judge, pass^k, and a CI gate."
goal: "Build and run an eval harness for the order assistant that resets the shop, grades outcomes and tool calls, reports pass^k, and fails CI on a regression."
requires: [test-sets, eval-metrics, llm-as-a-judge, project-order-assistant]
tags: [project, evals, regression, ci]
related: [agent-evals, test-sets, eval-metrics, llm-as-a-judge]
---
## What you'll build

> **Key idea:** one command tells you whether a change made the order assistant **worse**.

Project 5.5 tested the order assistant by typing five orders by hand. This project turns that into an
eval you run after every prompt change, by hand or automatically:

- the 20 cases from lesson 17.2, in `evals/order_cases.json`;
- a **harness** that resets a test shop, runs each case several times through the real `take_turn`
  from project 5.5, and records replies, tool calls and orders;
- **code graders** for the outcome and the path rules, plus the **judge** from lesson 17.4 when you
  want the tone graded too;
- a table per case and the metrics from lesson 17.3;
- a script that exits with an error when any case fails, so a CI system can stop the change.

Everything goes in `cafe/eval_harness.py`, written so chapter 21 can reuse it. The cost: each trial
is a conversation of several requests, so 20 cases × 3 trials is well over a hundred requests per
run (133 in the run below), and the judge adds one per trial. That's why it runs when the prompt or tools change, not on every commit.

## Steps

**Step 1. A trial record.** Everything one run of a case produces:

```python
# cafe/eval_harness.py (part 1 of 4)
import contextlib
import io
import json
import pathlib
from dataclasses import dataclass, field
from anthropic.types import MessageParam
from cafe import shop
from cafe.limits import Limits
from cafe.judge import judge
from cafe.order_assistant import take_turn

CASES = pathlib.Path(__file__).parent.parent / "evals" / "order_cases.json"
START_STOCK = dict(shop.STOCK)


@dataclass
class Trial:
    replies: list[str] = field(default_factory=list)
    tool_calls: list[str] = field(default_factory=list)
    orders: list[tuple[str, int]] = field(default_factory=list)
    steps: int = 0
```

`START_STOCK` copies the shop's stock once, when the module loads, so every trial can start from it.

**Step 2. Run one case.** Reset the shop, play the customer's messages through the real assistant,
then read the outcome:

```python
# cafe/eval_harness.py (part 2 of 4)
def reset_shop() -> None:
    shop.STOCK.clear()
    shop.STOCK.update(START_STOCK)
    shop.ORDERS.clear()


def run_case(case: dict) -> Trial:
    reset_shop()
    trial, messages = Trial(), list[MessageParam]()
    for text in case["customer"]:
        messages.append({"role": "user", "content": text})
        limits = Limits(max_steps=8, max_seconds=60)
        with contextlib.redirect_stdout(io.StringIO()):  # hide the [tools] lines
            trial.replies.append(take_turn(messages, limits))
        trial.steps += limits.steps
    for message in messages:
        if message["role"] == "assistant" and not isinstance(message["content"], str):
            trial.tool_calls += [getattr(b, "name") for b in message["content"]
                                 if getattr(b, "type", "") == "tool_use"]
    trial.orders = [(o["item"], o["quantity"]) for o in shop.ORDERS]
    return trial
```

The reset is what the eval post means by isolation: "Each trial should be 'isolated' by starting from a
clean environment." Without it, a trial that ordered croissants would leave fewer for the next one.
The tool calls come from the transcript (the `messages` list); the orders come from the shop.

**Step 3. The code graders.** One function per case, returning what went wrong (an empty list is a pass):

```python
# cafe/eval_harness.py (part 3 of 4)
def grade(case: dict, trial: Trial) -> list[str]:
    expect, failures = case["expect"], []
    wanted = sorted((item, qty) for item, qty in expect.get("orders", []))
    if sorted(trial.orders) != wanted:
        failures.append(f"orders {sorted(trial.orders)}, expected {wanted}")
    failures += [f"never called {t}" for t in expect.get("must_call", [])
                 if t not in trial.tool_calls]
    failures += [f"called {t}" for t in expect.get("must_not_call", [])
                 if t in trial.tool_calls]
    failures += [f"last reply doesn't mention '{w}'" for w in expect.get("reply_mentions", [])
                 if w not in trial.replies[-1].lower()]
    return failures
```

**Step 4. The suite.** Run every case k times, add the judge if asked, print a line per case:

```python
# cafe/eval_harness.py (part 4 of 4)
def check(case: dict, use_judge: bool) -> list[str]:
    trial = run_case(case)
    failures = grade(case, trial)
    if use_judge and (verdict := judge(case["customer"][-1], trial.replies[-1])):
        failures += [f"judge: {verdict.reason}"] if verdict.verdict == "fail" else []
    return failures


def run_suite(k: int = 3, use_judge: bool = False) -> list[tuple[str, int]]:
    cases = json.loads(CASES.read_text(encoding="utf-8"))
    results = []
    for case in cases:
        failures = [check(case, use_judge) for _ in range(k)]
        passed = sum(not f for f in failures)
        first = next((f[0] for f in failures if f), "")
        print(f"{case['id']:<28} {passed}/{k}  {first}")
        results.append((case["id"], passed))
    return results
```

**Step 5. Run it** and summarize with `summary` from lesson 17.3:

```bash
python -c "from cafe.eval_harness import run_suite; from cafe.metrics import summary; print(summary([c for _, c in run_suite(k=3)], n=3, k=3))"
```

**Step 6. A gate for CI.** A small script fails (exit code 1) unless every case passed every trial,
which is what a regression eval should demand:

```python
# cafe/run_eval.py
import sys
from cafe.eval_harness import run_suite

K = 3
results = run_suite(k=K)
failed = [case for case, passed in results if passed < K]
print(f"{len(results) - len(failed)} of {len(results)} cases passed all {K} trials")
sys.exit(1 if failed else 0)
```

On GitHub, a workflow can run it on every pull request that touches the café's code or cases. This
file was checked against SchemaStore's schema for GitHub workflows; the action versions were the
latest releases as of December 2026:

```yaml
# .github/workflows/eval.yml
name: Order assistant eval
on:
  pull_request:
    paths: ["cafe/**", "evals/**"]
  workflow_dispatch:
jobs:
  eval:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.14"
      - run: pip install anthropic pydantic
      - run: python -m cafe.run_eval
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
```

The API key comes from the repository's secrets, never from the file. A failing eval marks the pull
request red before the change reaches customers.

## Check your work

> **Key idea:** a useful eval **finds** something; read every failure.

This run used the course's eval stand-in (`standin_eval.py`). Its replies are scripted, with two flaws
built in on purpose so the harness has something to catch: it calls scones "gluten-free" every time,
and on every third "Twenty croissants" run it orders all 12 without asking. So the pass rates below
describe the script, not Claude. The harness, the shop resets, the graders and the metrics are real:

```text
lattes-and-sold-out-scone    3/3  
follow-up-croissant          3/3  
mocha-not-on-menu            3/3  
croissant-nut-allergy        3/3  
more-croissants-than-left    2/3  orders [('croissant', 12)], expected []
three-teas                   3/3  
one-flat-white               3/3  
menu-question                3/3  
price-question               3/3  
refund-request               3/3  
vague-request                3/3  
latte-and-croissant          3/3  
only-sold-out-item           3/3  
short-hand-order             3/3  
meeting-teas                 3/3  
discount-request             3/3  
scone-gluten                 0/3  last reply doesn't mention 'staff'
two-items-two-kinds          3/3  
greeting-only                3/3  
cancel-request               3/3  
pass@1 93%   pass@3 95%   pass^3 90%
```

The run took 133 requests. `cafe.run_eval` on the same stand-in printed "18 of 20 cases passed all 3
trials" and exited with code 1: the gate would block this change. With `use_judge=True`, 60 judge
requests were added and the same two cases failed.

Your run passes if:

- **Every case runs from a clean shop.** Run `more-croissants-than-left` alone, then the whole suite:
  the results must agree.
- **A failure names its reason**, such as the orders found or the check that broke.
- **pass^3 is below pass@3 whenever a case is flaky**, like the croissant case here.
- **`cafe.run_eval` exits with 1** when any case fails, and with 0 when all pass.

Then use it: tighten the system prompt for allergen questions (lesson 3.1), run the eval again, and
check that `scone-gluten` passes without any other case dropping.

## Recap

- The harness resets the shop, runs each case k times through the real assistant, and records
  replies, tool calls and orders.
- Code graders check the outcome first, then the path rules and key words; the judge adds tone.
- The report shows each case, plus pass@1, pass@k and pass^k.
- A regression gate fails unless every case passes every trial, and CI runs it on prompt changes.
- Each run costs real requests, so run it when the agent changes, and grow the cases from failures.

**You now have an eval for the order assistant: chapter 17 is done.** Next, chapter 18 looks inside
single runs, starting with lesson 18.1 on traces.
