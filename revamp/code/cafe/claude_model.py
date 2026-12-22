# cafe/claude_model.py
from typing import Any
import anthropic
from cafe.model import Message, Reply, Schema, Stop, Tool, ToolCall

STOPS: dict[str, Stop] = {"end_turn": "answer", "tool_use": "tools",
                          "max_tokens": "cut_off", "refusal": "refused"}


class ClaudeModel:
    def __init__(self, name: str, client: anthropic.Anthropic | None = None):
        self.name, self.client = name, client or anthropic.Anthropic()

    def reply(self, system: str, messages: list[Message], tools: list[Tool],
              schema: Schema | None = None) -> Reply:
        history: list[Any] = []
        for m in messages:
            if isinstance(m, str):
                history.append({"role": "user", "content": m})
            elif isinstance(m, Reply):
                history.append({"role": "assistant", "content": m.raw})
            else:
                history.append({"role": "user", "content": [
                    {"type": "tool_result", "tool_use_id": r.call.id, "content": r.output,
                     "is_error": r.failed} for r in m]})
        extra: dict[str, Any] = {} if schema is None else {"output_config": {"format": {
            "type": "json_schema", "schema": anthropic.transform_schema(schema)}}}
        r = self.client.messages.create(
            model=self.name, max_tokens=16000, system=system, messages=history,
            tools=[{"name": t["name"], "description": t["description"], "strict": True,
                    "input_schema": t["parameters"]} for t in tools], **extra)
        calls = [ToolCall(b.id, b.name, dict(b.input)) for b in r.content if b.type == "tool_use"]
        return Reply("".join(b.text for b in r.content if b.type == "text"), calls,
                     STOPS.get(r.stop_reason or "", "other"),
                     r.usage.input_tokens, r.usage.output_tokens,
                     [b.model_dump(mode="json", exclude_unset=True) for b in r.content])
