# cafe/traced_assistant.py
import json
from collections.abc import Callable
from anthropic.types import MessageParam, ToolParam, ToolResultBlockParam, ToolUseBlock
from opentelemetry.trace import Status, StatusCode
from cafe.limits import Limits
from cafe.order_assistant import HANDOVER, client
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.tools import TOOLS, run_tool
from cafe.tracing import tracer


RunTool = Callable[[str, dict], str]


def traced_tool(call: ToolUseBlock, run: RunTool = run_tool) -> ToolResultBlockParam:
    with tracer.start_as_current_span(f"execute_tool {call.name}") as span:
        span.set_attribute("gen_ai.operation.name", "execute_tool")
        span.set_attribute("gen_ai.tool.name", call.name)
        span.set_attribute("gen_ai.tool.call.id", call.id)
        span.set_attribute("cafe.tool.input", json.dumps(call.input))
        try:
            output = run(call.name, call.input)
        except Exception as error:
            span.set_status(Status(StatusCode.ERROR, type(error).__name__))
            return {"type": "tool_result", "tool_use_id": call.id,
                    "content": f"{type(error).__name__}: {error}", "is_error": True}
        span.set_attribute("cafe.tool.output", output)
        return {"type": "tool_result", "tool_use_id": call.id, "content": output}


def take_turn(messages: list[MessageParam], limits: Limits, task_id: str,
              tools: list[ToolParam] = TOOLS, run: RunTool = run_tool,
              system: str = SYSTEM_PROMPT_WITH_EXAMPLES) -> str:
    with tracer.start_as_current_span("invoke_agent order_assistant") as task:
        task.set_attribute("gen_ai.operation.name", "invoke_agent")
        task.set_attribute("gen_ai.agent.name", "order_assistant")
        task.set_attribute("cafe.task.id", task_id)
        while limits.exceeded() is None:
            response = client.messages.create(
                model="claude-opus-5-5", max_tokens=16000,
                system=system, tools=tools, messages=messages)
            limits.record(response.usage)
            messages.append({"role": "assistant", "content": response.content})
            if response.stop_reason == "end_turn":
                return "".join(b.text for b in response.content if b.type == "text")
            if response.stop_reason != "tool_use":
                task.set_status(Status(StatusCode.ERROR, f"stop_reason {response.stop_reason}"))
                return HANDOVER
            calls = [b for b in response.content if b.type == "tool_use"]
            messages.append({"role": "user", "content": [traced_tool(c, run) for c in calls]})
        task.set_status(Status(StatusCode.ERROR, "limit reached"))
        return HANDOVER
