# cafe/office_adk.py
import asyncio
from google.adk.agents import LlmAgent
from google.adk.runners import InMemoryRunner
from cafe.sales_tools import list_days, portions_sold

agent = LlmAgent(
    name="back_office", model="gemini-helium",
    instruction="You answer questions about Corner Café's sales. Use the tools.",
    tools=[list_days, portions_sold])


def ask(question: str) -> str:
    runner = InMemoryRunner(agent=agent, app_name="cafe")
    events = asyncio.run(runner.run_debug(question, quiet=True))
    parts = (events[-1].content and events[-1].content.parts) or []
    return "".join(part.text or "" for part in parts)
