# cafe/run_tools_v2.py
from anthropic.types import ToolResultBlockParam, ToolUseBlock
from cafe.results import ToolError, run_tool

BROKEN = ("The tool failed inside the café's system. Don't retry it; "
          "tell the customer a member of staff will help.")


def run_one(call: ToolUseBlock) -> ToolResultBlockParam:
    try:
        text = run_tool(call.name, call.input)
    except ToolError as problem:  # the model can fix this
        text, failed = str(problem), True
    except Exception:  # a bug or an outage: details go to your logs, not to Claude
        text, failed = BROKEN, True
    else:
        failed = False
    return {"type": "tool_result", "tool_use_id": call.id,
            "content": text, "is_error": failed}
