# cafe/planner_run.py
from cafe.catering import catering_menu, friday_stock
from cafe.planner import PLAN_FILE


def save_plan(steps: list[dict]) -> str:
    lines = [f"- [{'x' if s['done'] else ' '}] {s['task']}" for s in steps]
    PLAN_FILE.write_text("\n".join(lines) + "\n", encoding="utf-8")
    left = sum(not s["done"] for s in steps)
    return f"Plan saved, {left} of {len(steps)} steps left:\n" + "\n".join(lines)


def run_planner_tool(name: str, args: dict) -> str:
    if name == "update_plan":
        return save_plan(args["steps"])
    if name == "catering_menu":
        return catering_menu()
    if name == "friday_stock":
        return friday_stock(args["item"])
    return f"Unknown tool {name}."
