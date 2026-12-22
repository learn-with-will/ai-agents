# cafe/openai_model.py
import json
from typing import Any
import openai
from openai.types.responses import Response
from cafe.model import Message, Reply, Schema, Stop, Tool, ToolCall


def why_stopped(r: Response) -> Stop:
    if r.status == "incomplete" and r.incomplete_details:
        return "cut_off" if r.incomplete_details.reason == "max_output_tokens" else "other"
    if any(i.type == "function_call" for i in r.output):
        return "tools"
    if any(p.type == "refusal" for i in r.output if i.type == "message" for p in i.content):
        return "refused"
    return "answer" if r.status == "completed" else "other"


class OpenAIModel:
    """Also runs local models: pass a client whose base_url points at Ollama."""

    def __init__(self, name: str, client: openai.OpenAI | None = None):
        self.name, self.client = name, client or openai.OpenAI()

    def reply(self, system: str, messages: list[Message], tools: list[Tool],
              schema: Schema | None = None) -> Reply:
        history: list[Any] = []
        for m in messages:
            if isinstance(m, str):
                history.append({"role": "user", "content": m})
            elif isinstance(m, Reply):
                history += m.raw
            else:
                history += [{"type": "function_call_output", "call_id": r.call.id,
                             "output": r.output} for r in m]
        extra: dict[str, Any] = {} if schema is None else {"text": {"format": {
            "type": "json_schema", "name": "answer", "strict": True, "schema": schema}}}
        r = self.client.responses.create(
            model=self.name, instructions=system, input=history, store=False,
            tools=[{"type": "function", "strict": True, "name": t["name"],
                    "description": t["description"], "parameters": t["parameters"]}
                   for t in tools], **extra)
        calls = [ToolCall(i.call_id, i.name, json.loads(i.arguments)) for i in r.output
                 if i.type == "function_call"] if why_stopped(r) == "tools" else []
        return Reply(r.output_text, calls, why_stopped(r),
                     r.usage.input_tokens if r.usage else 0,
                     r.usage.output_tokens if r.usage else 0,
                     [i.model_dump(mode="json", exclude_unset=True) for i in r.output])
