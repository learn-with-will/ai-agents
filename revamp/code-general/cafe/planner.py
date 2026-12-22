# cafe/planner.py
from pathlib import Path
from typing import Any
from cafe.catering import catering_menu, friday_stock
from cafe.tools import tool

PLAN_FILE = Path("catering_plan.md")
STEP = {"type": "object", "additionalProperties": False, "required": ["task", "done"],
        "properties": {"task": {"type": "string"}, "done": {"type": "boolean"}}}
PLANNER_TOOLS = [
    tool("update_plan", "Save the whole plan as a list of steps. Call it first, and again "
         "after each step to tick it off or change the plan.",
         steps={"type": "array", "items": STEP, "description": "Every step, done or not."}),
    tool("catering_menu", "List catering items with price per portion, vegan or not, main or not."),
    tool("friday_stock", "How many portions of one catering item can be ready on Friday.",
         item={"type": "string", "description": "A catering menu item, e.g. 'vegan wrap'."}),
]
PLANNER_SYSTEM = """\
You plan catering orders for Corner Café. Before any other tool, write a plan with
update_plan: the steps you will take, none of them done. Work through it one step at a
time, and call update_plan after each step to tick it off. If a step turns up a
problem (an item runs short), change the plan instead of carrying on. Give the
customer your answer only when every step is done."""


def save_plan(steps: list[dict[str, Any]]) -> str:
    lines = [f"- [{'x' if s['done'] else ' '}] {s['task']}" for s in steps]
    PLAN_FILE.write_text("\n".join(lines) + "\n", encoding="utf-8")
    left = sum(not s["done"] for s in steps)
    return f"Plan saved, {left} of {len(steps)} steps left:\n" + "\n".join(lines)


def run_planner_tool(name: str, args: dict[str, Any]) -> str:
    if name == "update_plan":
        return save_plan(args["steps"])
    if name == "catering_menu":
        return catering_menu()
    return friday_stock(args["item"])
