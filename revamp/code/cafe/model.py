# cafe/model.py
from dataclasses import dataclass
from typing import Any, Literal, Protocol

# Why the model stopped: a final answer, tool calls, cut off at a limit, refused, or anything else.
Stop = Literal["answer", "tools", "cut_off", "refused", "other"]


@dataclass
class ToolCall:
    id: str
    name: str
    args: dict[str, Any]


@dataclass
class ToolResult:
    call: ToolCall
    output: str
    failed: bool = False


@dataclass
class Reply:
    text: str
    tool_calls: list[ToolCall]
    stop: Stop
    input_tokens: int
    output_tokens: int
    raw: list[dict[str, Any]]  # the provider's own items, sent back unchanged


Message = str | Reply | list[ToolResult]  # user text, a model reply, or tool results
Tool = dict[str, Any]  # name, description, parameters
Schema = dict[str, Any]  # a JSON Schema for the answer (chapter 7)


class Model(Protocol):
    def reply(self, system: str, messages: list[Message], tools: list[Tool],
              schema: Schema | None = None) -> Reply: ...
