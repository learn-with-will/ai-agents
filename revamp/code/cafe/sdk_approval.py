# cafe/sdk_approval.py
from claude_agent_sdk import ClaudeAgentOptions
from claude_agent_sdk.types import (PermissionResultAllow, PermissionResultDeny,
                                    ToolPermissionContext)


async def can_use_tool(tool_name: str, input_data: dict, context: ToolPermissionContext,
                       ) -> PermissionResultAllow | PermissionResultDeny:
    answer = input(f"Allow {tool_name} {input_data}? [y/N] ")
    if answer.strip().lower() == "y":
        return PermissionResultAllow(updated_input=input_data)
    return PermissionResultDeny(message="A member of staff said no.")


OPTIONS = ClaudeAgentOptions(
    allowed_tools=["Read", "Grep"],  # these run without asking
    can_use_tool=can_use_tool,       # everything else waits for a person
)
