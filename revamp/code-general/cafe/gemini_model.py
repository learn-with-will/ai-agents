# cafe/gemini_model.py
from typing import Any
from google import genai
from google.genai.interactions import Interaction
from cafe.model import Message, Reply, Schema, Stop, Tool, ToolCall

STOPS: dict[str, Stop] = {"completed": "answer", "incomplete": "cut_off"}


class GeminiModel:
    def __init__(self, name: str, client: genai.Client | None = None):
        self.name, self.client = name, client or genai.Client()

    def reply(self, system: str, messages: list[Message], tools: list[Tool],
              schema: Schema | None = None) -> Reply:
        history: list[Any] = []
        for m in messages:
            if isinstance(m, str):
                history.append({"type": "user_input", "content": [{"type": "text", "text": m}]})
            elif isinstance(m, Reply):
                history += m.raw
            else:
                history += [{"type": "function_result", "name": r.call.name, "call_id": r.call.id,
                             "result": [{"type": "text", "text": r.output}],
                             "is_error": r.failed} for r in m]
        extra: dict[str, Any] = {} if schema is None else {"response_format": {
            "type": "text", "mime_type": "application/json", "schema": schema}}
        r = self.client.interactions.create(
            model=self.name, system_instruction=system, input=history, store=False,
            tools=[{"type": "function", **t} for t in tools], **extra)
        assert isinstance(r, Interaction)  # a stream only comes back if you ask for one
        steps = list(r.steps or [])
        calls = [ToolCall(s.id, s.name, dict(s.arguments)) for s in steps
                 if s.type == "function_call"]
        stop = STOPS.get(str(r.status), "other")
        if calls and stop != "cut_off":
            stop = "tools"
        used = r.usage
        return Reply(r.output_text or "", calls, stop, (used and used.total_input_tokens) or 0,
                     (used and used.total_output_tokens) or 0,
                     [s.model_dump(mode="json") for s in steps])
