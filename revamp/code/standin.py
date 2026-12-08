"""Stand-in model: the real anthropic SDK, with HTTP answered by a script instead of the API.

Every request is checked against the documented tool-use rules before the next scripted reply
is returned. Usage: standin.install(script) before the lesson code creates its client.
"""
import itertools
import json
import anthropic
import httpx2

LOG: list[dict] = []
_ids = itertools.count(1)


def _check(body: dict) -> None:
    msgs = body["messages"]
    assert msgs[0]["role"] == "user"
    for a, b in zip(msgs, msgs[1:]):
        assert a["role"] != b["role"], "roles must alternate"
    for i, m in enumerate(msgs):
        if m["role"] != "assistant" or isinstance(m["content"], str):
            continue
        uses = [c["id"] for c in m["content"] if c["type"] == "tool_use"]
        if not uses:
            continue
        assert i + 1 < len(msgs), "tool_use without a following user message"
        nxt = msgs[i + 1]["content"]
        kinds = [c["type"] for c in nxt]
        n = kinds.count("tool_result")
        assert kinds[:n] == ["tool_result"] * n, "tool_result blocks must come first"
        got = [c["tool_use_id"] for c in nxt if c["type"] == "tool_result"]
        assert sorted(got) == sorted(uses), f"results {got} don't match calls {uses}"
    assert "temperature" not in body and "top_p" not in body


# Models that reject forced tool use (implement-tool-use and API errors pages, 2026-12-08).
NO_FORCED_TOOLS = {"claude-fable-5-2", "claude-mythos-5-2", "claude-opus-5-5",
                   "claude-sonnet-5-5", "claude-fable-5-1", "claude-mythos-5-1"}
FORCED_ERROR = 'tool_choice: type "tool" and "any" are not supported for this model.'


def install(script: list, stop: list[str] | None = None) -> None:
    """script: one entry per request: a content list, {"content": [...], "stop_reason": ...},
    or {"error": (status, error_type, message)} for an error response."""
    replies = iter(script)

    def handler(request: httpx2.Request) -> httpx2.Response:
        body = json.loads(request.content)
        LOG.append(body)
        _check(body)
        if (body.get("tool_choice", {}).get("type") in ("any", "tool")
                and body["model"] in NO_FORCED_TOOLS):
            # The API's answer, as given on the API errors page (2026-12-08).
            return httpx2.Response(400, json={"type": "error", "error": {
                "type": "invalid_request_error", "message": FORCED_ERROR},
                "request_id": f"req_stand_in_{len(LOG):02d}"})
        entry = next(replies)
        if isinstance(entry, dict) and "error" in entry:
            status, etype, message = entry["error"]
            return httpx2.Response(status, json={
                "type": "error", "error": {"type": etype, "message": message},
                "request_id": f"req_stand_in_{len(LOG):02d}"})
        content = entry["content"] if isinstance(entry, dict) else entry
        for c in content:
            if c["type"] == "tool_use":
                c.setdefault("id", f"toolu_stand_in_{next(_ids):02d}")
        reason = "tool_use" if any(c["type"] == "tool_use" for c in content) else "end_turn"
        if isinstance(entry, dict):
            reason = entry.get("stop_reason", reason)
        return httpx2.Response(200, json={
            "id": f"msg_stand_in_{len(LOG):02d}", "type": "message", "role": "assistant",
            "model": body["model"], "content": content, "stop_reason": reason,
            "stop_sequence": None, "usage": {"input_tokens": 0, "output_tokens": 0}})

    original = anthropic.Anthropic.__init__

    def patched(self, *args, **kwargs):
        kwargs.setdefault("api_key", "stand-in")
        kwargs["http_client"] = httpx2.Client(transport=httpx2.MockTransport(handler))
        original(self, *args, **kwargs)

    anthropic.Anthropic.__init__ = patched  # type: ignore[method-assign]


def thinking() -> dict:
    # Opus 5.5 returns thinking blocks with empty text by default ("omitted" display).
    return {"type": "thinking", "thinking": "", "signature": "stand-in-signature"}


def tool(name: str, **args) -> dict:
    return {"type": "tool_use", "name": name, "input": args}


def text(s: str) -> dict:
    return {"type": "text", "text": s}


def error(status: int, error_type: str, message: str) -> dict:
    return {"error": (status, error_type, message)}
