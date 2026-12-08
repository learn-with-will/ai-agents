# cafe/run_tools.py
from concurrent.futures import ThreadPoolExecutor
from anthropic.types import ToolResultBlockParam, ToolUseBlock
from cafe.tools import run_tool

READ_ONLY = {"get_menu", "check_stock"}


def run_one(call: ToolUseBlock) -> ToolResultBlockParam:
    try:
        output = run_tool(call.name, call.input)
    except Exception as error:
        return {"type": "tool_result", "tool_use_id": call.id,
                "content": f"{type(error).__name__}: {error}", "is_error": True}
    return {"type": "tool_result", "tool_use_id": call.id, "content": output}


def run_tools(calls: list[ToolUseBlock]) -> list[ToolResultBlockParam]:
    if all(call.name in READ_ONLY for call in calls):
        with ThreadPoolExecutor() as pool:
            return list(pool.map(run_one, calls))  # same order as the calls
    return [run_one(call) for call in calls]  # anything that changes data: one at a time
