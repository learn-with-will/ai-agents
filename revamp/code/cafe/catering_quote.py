# cafe/catering_quote.py
import json
from cafe.catering import catering_menu
from cafe.llm import complete

ORCHESTRATOR = ("You split a catering request for Corner Café into independent sub-tasks, "
                "one per part of the request that needs its own answer. Reply with only a "
                'JSON list like [{"task": "..."}], at most 4 items.')
WORKER = "You handle one part of a catering quote for Corner Café. Use only this menu: "


def plan_tasks(request: str) -> list[str]:
    reply = complete(request, system=ORCHESTRATOR)
    tasks = json.loads(reply)  # raises if the reply isn't JSON
    if not isinstance(tasks, list) or not 1 <= len(tasks) <= 4:
        raise ValueError(f"expected 1 to 4 tasks, got: {reply}")
    return [str(t["task"]) for t in tasks]

def quote(request: str) -> str:
    tasks = plan_tasks(request)                                           # orchestrator
    menu = catering_menu()
    results = [complete(t, system=WORKER + menu, effort="low") for t in tasks]  # workers
    parts = "\n\n".join(f"Task: {t}\nResult: {r}" for t, r in zip(tasks, results))
    return complete(f"Request: {request}\n\n{parts}\n\nWrite one short quote for the "
                    "customer from these results.", system=WORKER + menu)  # synthesis
