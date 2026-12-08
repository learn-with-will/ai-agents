# cafe/eval_harness.py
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
