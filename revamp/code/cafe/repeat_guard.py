# cafe/repeat_guard.py
import json
from collections import Counter
from typing import Any
from cafe.tool_loop import RunTool


def guard_repeats(run_tool: RunTool, max_same: int = 2) -> RunTool:
    """Answer for the tool once the same call with the same inputs has run max_same times."""
    seen: Counter[str] = Counter()

    def guarded(name: str, args: dict[str, Any]) -> str:
        key = name + json.dumps(args, sort_keys=True)
        seen[key] += 1
        if seen[key] > max_same:
            return (f"You already called {name} with these inputs {seen[key] - 1} times and the "
                    "answer won't change. Use what you have, or tell the customer.")
        return run_tool(name, args)

    return guarded
