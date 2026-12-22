# cafe/runner_adk.py
import asyncio
from google.adk.agents import LlmAgent
from google.adk.agents.run_config import RunConfig
from google.adk.runners import InMemoryRunner
from google.genai import types
from cafe.assistant import SYSTEM
from cafe.tool_functions import check_stock, get_menu, place_order

agent = LlmAgent(name="order_assistant", model="gemini-helium", instruction=SYSTEM,
                 tools=[get_menu, check_stock, place_order])


async def ask_async(request: str) -> str:
    runner = InMemoryRunner(agent=agent, app_name="cafe")
    session = await runner.session_service.create_session(app_name="cafe", user_id="customer")
    message = types.Content(role="user", parts=[types.Part(text=request)])
    answer = ""
    async for event in runner.run_async(user_id="customer", session_id=session.id,
                                        new_message=message,
                                        run_config=RunConfig(max_llm_calls=10)):
        if event.is_final_response() and event.content:
            answer = "".join(p.text or "" for p in event.content.parts or [])
    return answer


def ask(request: str) -> str:
    return asyncio.run(ask_async(request))
