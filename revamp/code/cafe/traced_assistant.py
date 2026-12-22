# cafe/traced_assistant.py
from cafe.config import get_model
from cafe.limits import Limits
from cafe.model import Message, Model, Tool
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.tool_loop import RunTool, run_loop
from cafe.tools import TOOLS, run_tool
from cafe.tracing import TracedModel, mark_failed, traced, tracer


def take_turn(messages: list[Message], task_id: str, tools: list[Tool] = TOOLS,
              run: RunTool = run_tool, limits: Limits | None = None,
              model: Model | None = None) -> str:
    with tracer.start_as_current_span("invoke_agent order_assistant") as task:
        task.set_attribute("gen_ai.operation.name", "invoke_agent")
        task.set_attribute("gen_ai.agent.name", "order_assistant")
        task.set_attribute("cafe.task.id", task_id)
        answer = run_loop(SYSTEM_PROMPT_WITH_EXAMPLES, tools, traced(run), messages,
                          limits or Limits(max_steps=8, max_seconds=120),
                          TracedModel(model or get_model()))
        if answer.startswith("[stopped"):
            mark_failed(answer)
        return answer
