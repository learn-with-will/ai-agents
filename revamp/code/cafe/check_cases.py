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
