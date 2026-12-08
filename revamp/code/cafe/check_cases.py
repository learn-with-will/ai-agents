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
