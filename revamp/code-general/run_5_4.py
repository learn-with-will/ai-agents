"""Lesson 5.4: the three SDK runners do the same order from the same script."""
import json
import os
import httpx2
import standin
from cafe import shop

os.environ.update(ANTHROPIC_API_KEY="x", OPENAI_API_KEY="x", GEMINI_API_KEY="x")
SCRIPT: list[standin.Entry] = [
    [("check_stock", {"item": "latte"}), ("check_stock", {"item": "scone"})],
    [("place_order", {"item": "latte", "quantity": 2})], "Two lattes, €7.00. No scones today."]
START = dict(shop.STOCK)


def answer_with(provider, bodies):
    left = iter(enumerate(SCRIPT))

    def answer(request):
        body = json.loads(request.content)
        bodies.append(body)
        n, entry = next(left)
        content = standin.items(provider, entry, n)
        return httpx2.Response(200, json=standin.envelope(
            provider, content, not isinstance(entry, str), {"model": "m", **body}))
    return answer


def report(name, text, bodies, tools):
    assert shop.STOCK["latte"] == 38 and len(shop.ORDERS) == 1, shop.ORDERS
    print(f"--- {name}: {len(bodies)} requests -> {text}\n{json.dumps(tools)}")
    shop.STOCK.update(START)
    shop.ORDERS.clear()


# Anthropic's Tool Runner
import anthropic
from cafe import runner_claude
bodies: list = []
runner_claude.client = anthropic.Anthropic(http_client=httpx2.Client(
    transport=httpx2.MockTransport(answer_with("claude", bodies))))
report("claude", runner_claude.ask("Two lattes and a scone, please."), bodies, bodies[0]["tools"][1])

# OpenAI Agents SDK
import agents
import openai
from cafe import runner_openai
bodies = []
agents.set_tracing_disabled(True)
agents.set_default_openai_client(openai.AsyncOpenAI(http_client=httpx2.AsyncClient(
    transport=httpx2.MockTransport(answer_with("openai", bodies)))), use_for_tracing=False)
report("openai", runner_openai.ask("Two lattes and a scone, please."), bodies, bodies[0]["tools"][1])

# Google ADK, with a scripted model in place of Gemini
from google.adk.models.base_llm import BaseLlm
from google.adk.models.llm_response import LlmResponse
from google.genai import types
from cafe import runner_adk
requests = []


class Scripted(BaseLlm):
    async def generate_content_async(self, llm_request, stream=False):
        entry = SCRIPT[len(requests)]
        requests.append(llm_request)
        parts = [types.Part(text=entry)] if isinstance(entry, str) else [
            types.Part(function_call=types.FunctionCall(name=n, args=a)) for n, a in entry]
        yield LlmResponse(content=types.Content(role="model", parts=parts))


runner_adk.agent.model = Scripted(model="scripted")
text = runner_adk.ask("Two lattes and a scone, please.")
declared = requests[0].config.tools[0].function_declarations[1]
report("adk", text, requests, declared.model_dump(exclude_none=True, mode="json"))
