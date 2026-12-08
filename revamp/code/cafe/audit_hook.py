# cafe/audit_hook.py
import dataclasses
import json
import time
from claude_agent_sdk import HookContext, HookInput, HookJSONOutput, HookMatcher
from cafe.back_office_agent import OPTIONS


async def log_tool_call(input_data: HookInput, tool_use_id: str | None,
                        context: HookContext) -> HookJSONOutput:
    if input_data["hook_event_name"] == "PreToolUse":
        with open("tool_calls.log", "a", encoding="utf-8") as log:
            log.write(json.dumps({"at": time.time(), "tool": input_data["tool_name"],
                                  "input": input_data["tool_input"]}) + "\n")
    return {}  # no decision: the normal permission rules apply


AUDITED = dataclasses.replace(
    OPTIONS, hooks={"PreToolUse": [HookMatcher(hooks=[log_tool_call])]})
