# cafe/approval_gate.py
from cafe.approval import Ask, RunTool

RISKY = {"order_from_supplier"}  # tools a person must approve, call by call


def with_approval(run_tool: RunTool, ask: Ask = input) -> RunTool:
    def guarded(name: str, args: dict) -> str:
        if name not in RISKY:
            return run_tool(name, args)
        answer = ask(f"Approve {name} {args}? [y/N] ")
        if answer.strip().lower() == "y":
            return run_tool(name, args)
        return (f"Declined by staff: {name} {args}. Don't retry; tell the customer "
                "a member of staff will follow up.")
    return guarded
