"""Runs cafe/mcp_agent.py: stand-in model (async client) + the REAL inventory server over stdio."""
import asyncio
import anthropic
import httpx2
import standin
from standin import thinking, tool, text

standin.install([
    [thinking(), tool("check_stock", item="scone"), tool("check_stock", item="croissant")],
    [thinking(), text("Scones are sold out (0 left) and there are 12 croissants, so scones need restocking first.")],
])
transport = anthropic.Anthropic()._client._transport  # the stand-in's MockTransport
_orig = anthropic.AsyncAnthropic.__init__


def _patched(self, *args, **kwargs):
    kwargs.setdefault("api_key", "stand-in")
    kwargs["http_client"] = httpx2.AsyncClient(transport=transport)  # pyright: ignore[reportArgumentType]
    _orig(self, *args, **kwargs)


anthropic.AsyncAnthropic.__init__ = _patched  # type: ignore[method-assign]
from cafe.mcp_agent import ask  # noqa: E402

print(asyncio.run(ask("Which is running lower, scones or croissants?")))
first = standin.LOG[0]
print("tools sent to Claude:", [(t["name"], t["input_schema"]) for t in first["tools"]])
second = standin.LOG[1]["messages"][-1]["content"]
print("results sent back:", [(c["content"], c.get("is_error")) for c in second])
