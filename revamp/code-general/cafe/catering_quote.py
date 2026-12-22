# cafe/catering_quote.py
from pydantic import BaseModel, ConfigDict, Field
from cafe.catering import catering_menu
from cafe.llm import complete, parse

ORCHESTRATOR = ("You split a catering request for Corner Café into independent tasks for "
                "colleagues who won't see the request. Put every number they need into the "
                "task. Don't answer the tasks.")
WORKER = ("You do one task for a catering quote at Corner Café. Answer in one or two plain "
          "sentences, with items and quantities, no prices. Use only this menu: ")


class Plan(BaseModel):
    model_config = ConfigDict(extra="forbid")
    tasks: list[str] = Field(description="1 to 4 sub-tasks, each a complete sentence.")


def quote(request: str) -> str:
    tasks = parse(request, Plan, ORCHESTRATOR).tasks  # orchestrator
    if not 1 <= len(tasks) <= 4:
        raise ValueError(f"expected 1 to 4 tasks, got {len(tasks)}")
    system = WORKER + catering_menu()
    results = [complete(task, system, small=True) for task in tasks]  # workers
    for task, result in zip(tasks, results):
        print(f"* {task}\n  -> {result}")
    parts = "\n\n".join(f"Task: {t}\nResult: {r}" for t, r in zip(tasks, results))
    return complete(f"Request: {request}\n\n{parts}\n\nWrite one short quote for the customer "
                    "from these results.", system)  # synthesis
