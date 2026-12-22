# cafe/run_tools_v2.py
from cafe.model import ToolCall, ToolResult
from cafe.results import ToolError, run_tool

BROKEN = ("The tool failed inside the café's system. Don't retry it. "
          "Tell the customer a member of staff will help.")


def run_one(call: ToolCall) -> ToolResult:
    try:
        return ToolResult(call, run_tool(call.name, call.args))
    except ToolError as problem:  # the model can fix this
        return ToolResult(call, f"Error: {problem}", failed=True)
    except Exception as error:  # a bug or an outage: the details go to your log
        print(f"  [log] {call.name}: {type(error).__name__}: {error}")
        return ToolResult(call, f"Error: {BROKEN}", failed=True)
