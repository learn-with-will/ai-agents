# cafe/eval_harness.py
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
