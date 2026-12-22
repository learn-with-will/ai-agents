# cafe/runner_adk.py
import asyncio
from google.adk.agents import LlmAgent
from google.adk.agents.run_config import RunConfig
from google.adk.runners import InMemoryRunner
from cafe.assistant import SYSTEM
from cafe.tool_functions import check_stock, get_menu, place_order

agent = LlmAgent(name="order_assistant", model="gemini-helium", instruction=SYSTEM,
                 tools=[get_menu, check_stock, place_order])


def ask(request: str) -> str:
    runner = InMemoryRunner(agent=agent, app_name="cafe")
    events = asyncio.run(runner.run_debug(
        request, quiet=True, run_config=RunConfig(max_llm_calls=10)))
    parts = (events[-1].content and events[-1].content.parts) or []
    return "".join(part.text or "" for part in parts)
