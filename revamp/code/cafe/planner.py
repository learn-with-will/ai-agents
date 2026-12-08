# cafe/planner.py
import pathlib
from anthropic.types import ToolParam

PLAN_FILE = pathlib.Path("catering_plan.md")
ITEM = {"type": "string", "description": "A catering menu item, e.g. 'vegan wrap'."}
STEP = {"type": "object", "additionalProperties": False, "required": ["task", "done"],
        "properties": {"task": {"type": "string"}, "done": {"type": "boolean"}}}

PLANNER_TOOLS: list[ToolParam] = [
    {"name": "update_plan", "strict": True,
     "description": "Save the whole plan as a list of steps. Call it first, and again "
                    "after each step to tick it off or change the plan.",
     "input_schema": {"type": "object", "additionalProperties": False, "required": ["steps"],
                      "properties": {"steps": {"type": "array", "items": STEP}}}},
    {"name": "catering_menu", "strict": True,
     "description": "List catering items with price per portion, vegan or not, main or not.",
     "input_schema": {"type": "object", "properties": {}, "additionalProperties": False}},
    {"name": "friday_stock", "strict": True,
     "description": "How many portions of one catering item can be ready on Friday.",
     "input_schema": {"type": "object", "properties": {"item": ITEM},
                      "required": ["item"], "additionalProperties": False}},
]

PLANNER_SYSTEM = """You plan catering orders for Corner Café. Before any other tool, write a plan with
update_plan: the steps you will take, all unticked. Work through it one step at a
time, and call update_plan after each step to tick it off. If a step turns up a
problem (an item runs short), change the plan instead of carrying on. Give the
customer your answer only when every step is ticked."""
