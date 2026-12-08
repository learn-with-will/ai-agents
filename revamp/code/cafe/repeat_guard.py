# cafe/repeat_guard.py
import json
from collections import Counter
from cafe.tool_loop import RunTool


def guard_repeats(run_tool: RunTool, max_same: int = 2) -> RunTool:
    seen: Counter[str] = Counter()

    def guarded(name: str, args: dict) -> str:
        key = name + json.dumps(args, sort_keys=True)
        seen[key] += 1
        if seen[key] > max_same:
            return (f"You already called {name} with these inputs {seen[key] - 1} times "
                    "and the answer won't change. Use what you have, or tell the customer.")
        return run_tool(name, args)

    return guarded
