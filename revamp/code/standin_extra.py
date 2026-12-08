"""Stand-in model, extended for chapter 19 (and later): scripted token usage, server-sent-event
streams in the documented event format, and the Message Batches endpoints.

Like standin.py, every Messages request is checked with standin._check first. Token counts and
the order of batch results are SCRIPTED: they exercise the code, they are not measurements.
Usage: standin_extra.install(script) before the lesson code creates its client, where each
script entry is {"content": [...], "usage": {...}} (usage optional), or for a batch run,
install(batch_replies={custom_id: entry, ...}).
"""
import json
import anthropic
import httpx2
import standin

LOG: list[dict] = []
BATCH_ID = "msgbatch_stand_in_01"
BASE = "https://api.anthropic.com/v1/messages/batches"


def _message(body: dict, entry: dict, n: int) -> dict:
    content = entry["content"]
    for c in content:
        if c["type"] == "tool_use":
            c.setdefault("id", f"toolu_extra_{n:02d}_{content.index(c)}")
    reason = entry.get("stop_reason") or (
        "tool_use" if any(c["type"] == "tool_use" for c in content) else "end_turn")
    usage = {"input_tokens": 0, "output_tokens": 0, "cache_read_input_tokens": 0,
             "cache_creation_input_tokens": 0, **entry.get("usage", {})}
    return {"id": f"msg_extra_{n:02d}", "type": "message", "role": "assistant",
            "model": body["model"], "content": content, "stop_reason": reason,
            "stop_sequence": None, "usage": usage}


def _sse(message: dict, pieces: int = 4) -> str:
    """The documented event flow: message_start, then per block start/deltas/stop,
    message_delta (stop reason, cumulative output tokens), message_stop."""
    def event(name: str, data: dict) -> str:
        return f"event: {name}\ndata: {json.dumps(data)}\n\n"
    start = {**message, "content": [], "stop_reason": None,
             "usage": {**message["usage"], "output_tokens": 1}}
    out = [event("message_start", {"type": "message_start", "message": start})]
    for i, block in enumerate(message["content"]):
        if block["type"] == "text":
            out.append(event("content_block_start", {"type": "content_block_start", "index": i,
                                                     "content_block": {"type": "text", "text": ""}}))
            words = block["text"].split(" ")
            size = max(1, len(words) // pieces)
            chunks = [" ".join(words[k:k + size]) for k in range(0, len(words), size)]
            for k, chunk in enumerate(chunks):
                piece = chunk if k == 0 else " " + chunk
                out.append(event("content_block_delta", {"type": "content_block_delta", "index": i,
                                 "delta": {"type": "text_delta", "text": piece}}))
        elif block["type"] == "tool_use":
            out.append(event("content_block_start", {"type": "content_block_start", "index": i,
                             "content_block": {**block, "input": {}}}))
            out.append(event("content_block_delta", {"type": "content_block_delta", "index": i,
                             "delta": {"type": "input_json_delta",
                                       "partial_json": json.dumps(block["input"])}}))
        out.append(event("content_block_stop", {"type": "content_block_stop", "index": i}))
    out.append(event("message_delta", {"type": "message_delta",
                     "delta": {"stop_reason": message["stop_reason"], "stop_sequence": None},
                     "usage": {"output_tokens": message["usage"]["output_tokens"]}}))
    out.append(event("message_stop", {"type": "message_stop"}))
    return "".join(out)


def install(script: list | None = None, batch_replies: dict | None = None) -> None:
    replies = iter(script or [])
    batch: dict = {}

    def handler(request: httpx2.Request) -> httpx2.Response:
        path = request.url.path
        if path == "/v1/messages/batches" and request.method == "POST":
            body = json.loads(request.content)
            LOG.append({"batch_create": [r["custom_id"] for r in body["requests"]]})
            for r in body["requests"]:
                standin._check(r["params"])
            batch["requests"] = body["requests"]
            return httpx2.Response(200, json=_batch_object("in_progress", len(body["requests"])))
        if path == f"/v1/messages/batches/{BATCH_ID}":
            LOG.append({"batch_retrieve": BATCH_ID})
            return httpx2.Response(200, json=_batch_object("ended", len(batch["requests"])))
        if path == f"/v1/messages/batches/{BATCH_ID}/results":
            lines = []
            for n, r in enumerate(reversed(batch["requests"]), 1):  # scripted: any order
                msg = _message(r["params"], (batch_replies or {})[r["custom_id"]], n)
                lines.append(json.dumps({"custom_id": r["custom_id"],
                                         "result": {"type": "succeeded", "message": msg}}))
            return httpx2.Response(200, text="\n".join(lines) + "\n",
                                   headers={"content-type": "application/binary"})
        body = json.loads(request.content)
        LOG.append(body)
        standin._check(body)
        message = _message(body, next(replies), len(LOG))
        if body.get("stream"):
            return httpx2.Response(200, text=_sse(message),
                                   headers={"content-type": "text/event-stream"})
        return httpx2.Response(200, json=message)

    def _batch_object(status: str, count: int) -> dict:
        ended = status == "ended"
        return {"id": BATCH_ID, "type": "message_batch", "processing_status": status,
                "request_counts": {"processing": 0 if ended else count,
                                   "succeeded": count if ended else 0,
                                   "errored": 0, "canceled": 0, "expired": 0},
                "ended_at": "2026-12-09T02:00:00Z" if ended else None,
                "created_at": "2026-12-08T22:00:00Z", "expires_at": "2026-12-09T22:00:00Z",
                "cancel_initiated_at": None,
                "results_url": f"{BASE}/{BATCH_ID}/results" if ended else None}

    original = anthropic.Anthropic.__init__

    def patched(self, *args, **kwargs):
        kwargs.setdefault("api_key", "stand-in")
        kwargs["http_client"] = httpx2.Client(transport=httpx2.MockTransport(handler))
        original(self, *args, **kwargs)

    anthropic.Anthropic.__init__ = patched  # type: ignore[method-assign]
