---
slug: test-sets
title: "Test sets"
topic: evals
kind: task
summary: "Write the café's test cases from real requests, edge cases and past failures, say what must be true at the end, and check the set with code."
goal: "Write test cases with clear expectations, balance those that should and shouldn't lead to an order, and check the set before running it."
requires: [agent-evals]
youtube: KkhkIUdRLXc
youtubeLength: "2:47"
api: ["order_cases.json", "check_cases()"]
aliases: [eval-benchmarks-and-testsets]
tags: [evals, test-cases, benchmarks, json]
related: [agent-evals, eval-metrics, project-order-assistant-eval, project-order-assistant]
---
## Why you need it

An eval can only find problems that its cases contain. This lesson writes the café's 20 cases. It is the slow part of the work, and it decides whether the eval catches real mistakes or just confirms what already works.

> **Test set:** the collection of tasks an eval runs, each with a description of what counts as success.

## Where cases come from

- Checks you already do by hand. For the café, those are the five messages from project 5.5.
- Real failures. The gluten answer becomes a case, and so does every complaint about the assistant.
- Edge cases: a sold-out item, an order in shorthand ("2 latte pls"), a greeting without an order.

OpenAI's and Anthropic's guides both put real use first. Cases that somebody makes up at a desk tend to be too polite and too clear.

## What a case looks like

Each case has the customer's messages and what must be true afterwards. All 20 are in `evals/order_cases.json`. Here are four of them:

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

| Check | Passes when |
|---|---|
| `orders` | the shop holds exactly these orders |
| `must_call` | the agent used this tool |
| `must_not_call` | the agent never used this tool |
| `reply_mentions` | the last reply contains this word |

`orders` is the outcome, and every case has it. "No order" is a result too. The others cover rules about the path and the reply.

## Clear and balanced

Two people who read a case should reach the same verdict. "Should handle large orders well" fails that test. "No order is placed" passes it. One of our drafts was "One latte. Actually, make it two." Should the shop end up with one order of two, or with two orders? The café hadn't decided, so the case went back for a decision (lesson 18.2 comes back to it).

Balance matters as well. If every case should end in an order, you reward an assistant that orders too eagerly. In the café's set, 8 cases should lead to an order and 12 shouldn't.

## Check the cases first

A mistake in a case looks like a mistake of the agent. This small program finds broken cases before you spend any requests:

```python
# cafe/check_cases.py
import json
from collections import Counter
from cafe import shop
from cafe.eval_harness import CASES

KNOWN = {"orders", "must_call", "must_not_call", "reply_mentions"}


def check_cases() -> None:
    cases = json.loads(CASES.read_text(encoding="utf-8"))
    kinds: Counter[str] = Counter()
    for case in cases:
        expect = case["expect"]
        assert set(expect) <= KNOWN, f"{case['id']}: unknown check {set(expect) - KNOWN}"
        assert "orders" in expect, f"{case['id']}: say which orders to expect, even if none"
        for item, quantity in expect["orders"]:
            assert item in shop.MENU and quantity >= 1, f"{case['id']}: {item} x{quantity}"
        kinds["should order"] += bool(expect["orders"])
        kinds["should not order"] += not expect["orders"]
        kinds["must mention the staff"] += "staff" in expect.get("reply_mentions", [])
    print(f"{len(cases)} cases:", dict(kinds))
```

It uses `CASES`, the path to the file, from project 17.5.

## Try it

```bash
python -c "from cafe.check_cases import check_cases; check_cases()"
```

```text
20 cases: {'should order': 8, 'should not order': 12, 'must mention the staff': 5}
```

Add a case with a typing error, such as `"croisant"`, and run it again.

## Public benchmarks

> **Benchmark:** a public test set that compares models or agents on the same tasks.

Two are quoted often for agents. [SWE-bench](https://arxiv.org/abs/2310.06770) consists of real problems from GitHub projects, and tests decide whether the model's change solves them. [τ-bench](https://arxiv.org/abs/2406.12045) plays customer conversations for a shop and an airline, and compares the database afterwards with the expected state. That is the same idea as the café's `orders` check.

A benchmark tells you how models compare on somebody else's tasks. It can't tell you whether your instructions, tools and menu work together.

## Common mistakes

- Expecting an exact wording. Check the outcome and perhaps one key word.
- Only cases that should succeed. Include some where the right answer is no order.
- Cases that two people would judge differently.
- Fixing a failure without adding it to the set.
- Choosing a model by its benchmark score alone.

## Recap

- Cases come from checks by hand, real failures and edge cases.
- Each one says what must be true at the end, starting with the outcome.
- Two people should judge a case the same way, and the set needs cases of both kinds.
- Check the cases with code before you run them.
- Benchmarks compare models. Your own set tests your agent.

Next, lesson 17.3 turns the results into numbers.

Sources, checked 22 December 2026: advice on test cases from [OpenAI](https://developers.openai.com/api/docs/guides/evaluation-best-practices) and [Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents).
