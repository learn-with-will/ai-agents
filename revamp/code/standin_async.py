"""Async stand-in model for AsyncAnthropic. A responder function picks each reply from the
request body (concurrent requests arrive in any order), and every reply waits DELAY seconds
to stand in for the model's time, so the timing shows whether calls really overlapped."""
import asyncio
import json
from collections.abc import Callable
import anthropic
import httpx2
from standin import _check

LOG: list[dict] = []
DELAY = 0.5


def install_async(responder: Callable[[dict], list[dict]]) -> None:
    async def handler(request: httpx2.Request) -> httpx2.Response:
        body = json.loads(request.content)
        LOG.append(body)
        _check(body)
        await asyncio.sleep(DELAY)
        return httpx2.Response(200, json={
            "id": f"msg_stand_in_async_{len(LOG):02d}", "type": "message", "role": "assistant",
            "model": body["model"], "content": responder(body), "stop_reason": "end_turn",
            "stop_sequence": None, "usage": {"input_tokens": 0, "output_tokens": 0}})

    original = anthropic.AsyncAnthropic.__init__

    def patched(self, *args, **kwargs):
        kwargs.setdefault("api_key", "stand-in")
        kwargs["http_client"] = httpx2.AsyncClient(transport=httpx2.MockTransport(handler))
        original(self, *args, **kwargs)

    anthropic.AsyncAnthropic.__init__ = patched  # type: ignore[method-assign]
