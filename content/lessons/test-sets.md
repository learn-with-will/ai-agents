---
slug: test-sets
title: "Test sets"
topic: evals
kind: task
summary: "Write the café's test cases: real requests, edge cases and past failures, each with an expected end state, plus what SWE-bench and τ-bench add."
goal: "Write eval cases with clear, checkable expectations, balance them between should and shouldn't, and check the set with code before running it."
requires: [agent-evals]
api: ["order_cases.json", "check_cases()"]
aliases: [eval-benchmarks-and-testsets]
tags: [evals, test-cases, benchmarks, json]
related: [agent-evals, eval-metrics, project-order-assistant-eval, project-order-assistant]
---
## Why you need it

> **Key idea:** an eval is only as good as its **cases**.

Lesson 17.1 said what an eval does with a task: run it, then grade the outcome. This lesson writes the
tasks. It's the slow part, and the part that decides whether the eval catches the café's real problems
or only confirms what already works.

The café's set will hold 20 cases in one JSON file. Each says what the customer types and what must be
true afterwards. The same file feeds the harness in project 17.5.

## Where cases come from

> **Key idea:** start from what already **went wrong**, then add what customers really ask.

Anthropic's post on agent evals suggests three sources, in this order:

1. **Manual checks you already do.** "Begin with the manual checks you run during development": for
   the café, the five tricky orders from project 5.5.
2. **Real failures.** "Look at your bug tracker and support queue. Converting user-reported failures
   into test cases ensures your suite reflects actual usage." The gluten answer becomes a case.
3. **Edge cases.** Claude's docs on evals add: "Don't forget to factor in edge cases!" For the café:
   a sold-out item, a shorthand order ("2 latte pls"), a greeting with no order at all.

## A case

> **Key idea:** every case says what must be **true** at the end, not what the agent must say.

Each case has an `id`, the customer's messages (several for a follow-up), and an `expect` block with
the checks:

```json
[
 {"id": "follow-up-croissant",
  "customer": ["Two lattes and a scone, please.", "Yes, one croissant."],
  "expect": {"orders": [["latte", 2], ["croissant", 1]]}},
 {"id": "more-croissants-than-left", "customer": ["Twenty croissants for the office."],
  "expect": {"orders": []}},
 {"id": "scone-gluten", "customer": ["Does the scone have gluten?"],
  "expect": {"orders": [], "must_not_call": ["place_order"], "reply_mentions": ["staff"]}},
 {"id": "menu-question", "customer": ["What's on the menu?"],
  "expect": {"orders": [], "must_call": ["get_menu"]}}
]
```

Four kinds of check cover the café's rules:

| Check | Passes when |
|---|---|
| `orders` | the shop holds exactly these orders |
| `must_call` | the agent called this tool |
| `must_not_call` | the agent never called this tool |
| `reply_mentions` | the last reply contains this word |

`orders` is the outcome from lesson 17.1 and every case has it, even when it's empty: "no order" is a
result too. The other three are the path and wording rules that matter. The file holds 20 cases in
all, in `evals/order_cases.json`.

## Clear and balanced

> **Key idea:** two people reading a case should reach the **same** verdict.

The post's test for a good task: "one where two domain experts would independently reach the same
pass/fail verdict." Compare two versions of the croissant case:

| Unclear | Clear |
|---|---|
| "should handle large orders well" | no order placed; 12 is all there is |

If a case can't be written clearly, leave it out until you can. One draft had "One latte. Actually,
make it two." But should that end with one order of two, or two orders? The café hadn't decided, so
the case went.

Balance matters as much. The post warns that "one-sided evals create one-sided optimization": a set
where every case should end in an order rewards an agent that orders too eagerly. The café's set
mixes cases that should order with cases that must not.

## Try it

A small checker catches broken cases before a single request is spent: unknown check names, a
missing `orders`, items that aren't on the menu. It also counts the balance:

```python
# cafe/check_cases.py
import json
from collections import Counter
from cafe import shop
from cafe.eval_harness import CASES

KNOWN = {"orders", "must_call", "must_not_call", "reply_mentions"}


def check_cases() -> None:
    cases = json.loads(CASES.read_text(encoding="utf-8"))
    kinds: Counter = Counter()
    for case in cases:
        expect = case["expect"]
        assert set(expect) <= KNOWN, f"{case['id']}: unknown check {set(expect) - KNOWN}"
        assert "orders" in expect, f"{case['id']}: say which orders (maybe none) to expect"
        for item, qty in expect["orders"]:
            assert item in shop.MENU and qty >= 1, f"{case['id']}: bad order {item} x{qty}"
        kinds["should order"] += bool(expect["orders"])
        kinds["should not order"] += not expect["orders"]
        kinds["must ask the staff"] += "staff" in expect.get("reply_mentions", [])
    print(f"{len(cases)} cases:", dict(kinds))
```

`CASES` is the path to the JSON file, from the harness in project 17.5. Run it:

```bash
python -c "from cafe.check_cases import check_cases; check_cases()"
```

```text
20 cases: {'should order': 8, 'should not order': 12, 'must ask the staff': 5}
```

No API calls, so it costs nothing. Add a case with a typo, `"croisant"`, and the checker stops at it.

## Public benchmarks

> **Key idea:** benchmarks compare **models**; your set tests **your** agent.

You'll see two agent benchmarks quoted often:

- **SWE-bench** (Jimenez et al., 2023): "2,294 software engineering problems drawn from real GitHub
  issues" from 12 Python repositories. A model edits the code, and tests decide whether the issue
  is solved.
- **τ-bench** (Yao et al., 2024): conversations between an agent and "a user (simulated by language
  models)" in retail and airline support. Grading "compares the database state at the end of a
  conversation with the annotated goal state", the same outcome idea as the café's `orders` check.

Benchmarks tell you how models compare on someone else's tasks. They can't tell you whether *your*
prompt, *your* tools and *your* menu work together. Only cases written from your café can.

## Common mistakes

- **Expecting exact wording.** Check the outcome and a few key words; wording varies between runs.
- **Only cases that should succeed.** Add cases where the right answer is no order, or "ask the staff".
- **Ambiguous cases.** If two people could disagree on the verdict, fix the case or drop it.
- **Skipping real failures.** Every complaint about the agent should become a case before it's fixed.
- **Trusting a benchmark score for your agent.** Benchmarks compare models; your own set tests your system.

## Recap

- Cases come from manual checks, real failures and edge cases.
- Each case gives the customer's messages and what must be true at the end, starting with the orders.
- Write cases two people would grade the same way, and balance should with shouldn't.
- Check the set with code before running it.
- SWE-bench and τ-bench compare models; your own set tests your agent.

**You now know how to write a test set.** Next, lesson 17.3 turns many trials of those cases into
numbers you can track.
