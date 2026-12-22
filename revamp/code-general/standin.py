"""Scripted stand-in for the hosted providers: the real SDKs, with HTTP answered from a script.

script: one entry per request, either a final text or a list of (tool name, args).
Each request is checked against the documented rules: the provider's own items come back
unchanged, and every tool call is answered, in order, by its id. Nothing leaves the computer.
"""
import json
from collections.abc import Callable
from typing import Any
import anthropic
import httpx2
import openai
from google import genai
from google.genai import types
from cafe.claude_model import ClaudeModel
from cafe.gemini_model import GeminiModel
from cafe.model import Model
from cafe.openai_model import OpenAIModel

Entry = str | list[tuple[str, dict[str, Any]]]
# The docs find tool calls by step type and don't say which status comes with them: test both.
GEMINI_TOOL_STATUS = "requires_action"
PROVIDERS = ("gemini", "openai", "claude")


def items(provider: str, entry: Entry, n: int) -> list[dict]:
    """The provider's own items for one scripted reply, reasoning item first."""
    calls = [] if isinstance(entry, str) else entry
    ids = [f"call_{n}_{i}" for i in range(len(calls))]
    if provider == "claude":
        body = [{"type": "tool_use", "id": i, "name": c, "input": a} for i, (c, a) in zip(ids, calls)]
        return [{"type": "thinking", "thinking": "", "signature": f"sig{n}"}] + (
            body or [{"type": "text", "text": entry}])
    if provider == "openai":
        body = [{"type": "function_call", "id": f"fc_{i}", "call_id": i, "name": c,
                 "arguments": json.dumps(a), "status": "completed"} for i, (c, a) in zip(ids, calls)]
        return [{"type": "reasoning", "id": f"rs{n}", "summary": [], "encrypted_content": f"enc{n}"}] + (
            body or [{"type": "message", "id": f"m{n}", "role": "assistant", "status": "completed",
                      "content": [{"type": "output_text", "text": entry, "annotations": []}]}])
    body = [{"type": "function_call", "id": i, "name": c, "arguments": a}
            for i, (c, a) in zip(ids, calls)]
    return [{"type": "thought", "signature": f"sig{n}"}] + (
        body or [{"type": "model_output", "content": [{"type": "text", "text": entry}]}])


def envelope(provider: str, content: list[dict], tools: bool, body: dict) -> dict:
    if provider == "claude":
        return {"id": "m", "type": "message", "role": "assistant", "model": body["model"],
                "content": content, "stop_reason": "tool_use" if tools else "end_turn",
                "stop_sequence": None, "usage": {"input_tokens": 0, "output_tokens": 0}}
    if provider == "openai":
        return {"id": "r", "object": "response", "created_at": 0, "model": body["model"],
                "status": "completed", "output": content, "parallel_tool_calls": True,
                "tool_choice": "auto", "tools": [],
                "usage": {"input_tokens": 0, "output_tokens": 0, "total_tokens": 0,
                          "input_tokens_details": {"cached_tokens": 0},
                          "output_tokens_details": {"reasoning_tokens": 0}}}
    return {"id": "i", "object": "interaction", "model": body["model"], "steps": content,
            "status": GEMINI_TOOL_STATUS if tools else "completed",
            "created": "2026-12-22T00:00:00Z", "updated": "2026-12-22T00:00:00Z",
            "usage": {"total_input_tokens": 0, "total_output_tokens": 0, "total_tokens": 0}}


def check(provider: str, body: dict, sent: list[list[dict]]) -> None:
    """The history must hold every earlier reply unchanged, followed by a result per call."""
    if provider == "claude":
        turns = body["messages"][1:]  # later customer messages are plain text and not checked
        flat = [b for t in turns if not isinstance(t["content"], str) for b in t["content"]
                if not (t["role"] == "user" and b["type"] == "text")]
        kinds = ("tool_use", "id", "tool_result", "tool_use_id")
    else:
        assert body["store"] is False
        flat = [i for i in body["input"][1:]
                if i.get("role") != "user" and i.get("type") != "user_input"]
        kinds = (("function_call", "call_id", "function_call_output", "call_id") if provider == "openai"
                 else ("function_call", "id", "function_result", "call_id"))
    call, call_id, result, result_id = kinds
    pos = 0
    for reply in sent:
        for want in reply:
            got = flat[pos]
            assert all(got.get(k) == v for k, v in want.items()), (provider, got, want)
            pos += 1
        for want in (c for c in reply if c["type"] == call):
            assert flat[pos]["type"] == result and flat[pos][result_id] == want[call_id], flat[pos]
            pos += 1
    assert pos == len(flat), f"{provider}: unexpected extra items"


def model(provider: str, script: list[Entry] | Callable[[dict, int], Entry],
          archive: list[list[dict]] | None = None) -> Model:
    """A list answers in order; a function gets the request and the number of earlier replies.

    archive: every reply so far, shared by models that continue each other's conversations.
    """
    left, sent = iter([] if callable(script) else script), []

    def answer(request: httpx2.Request) -> httpx2.Response:
        body = json.loads(request.content)
        past = sent
        if archive is not None:  # the replies this request says it continues
            text = json.dumps(body)
            past = [r for r in archive if f'"{r[0].get("signature") or r[0].get("id")}"' in text]
        check(provider, body, past)
        entry = script(body, len(past)) if callable(script) else next(left)
        content = items(provider, entry, len(sent if archive is None else archive))
        (sent if archive is None else archive).append(content)
        return httpx2.Response(200, json=envelope(provider, content, not isinstance(entry, str), body))

    http = httpx2.Client(transport=httpx2.MockTransport(answer))
    if provider == "claude":
        return ClaudeModel("claude-opus-5-6", anthropic.Anthropic(api_key="x", http_client=http))
    if provider == "openai":
        return OpenAIModel("gpt-6.2-sol", openai.OpenAI(api_key="x", http_client=http))
    return GeminiModel("gemini-helium", genai.Client(
        api_key="x", http_options=types.HttpOptions(httpx_client=http)))
