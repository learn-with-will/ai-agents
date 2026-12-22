# cafe/run_tools.py
from concurrent.futures import ThreadPoolExecutor
from cafe.model import ToolCall, ToolResult
from cafe.tools import run_tool

READ_ONLY = {"get_menu", "check_stock"}


def run_one(call: ToolCall) -> ToolResult:
    try:
        return ToolResult(call, run_tool(call.name, call.args))
    except Exception as error:
        return ToolResult(call, f"{type(error).__name__}: {error}", failed=True)


def run_tools(calls: list[ToolCall]) -> list[ToolResult]:
    if all(call.name in READ_ONLY for call in calls):
        with ThreadPoolExecutor() as pool:
            return list(pool.map(run_one, calls))  # same order as the calls
    return [run_one(call) for call in calls]  # anything that changes data: one at a time
