# cafe/runner_openai.py
from agents import Agent, Runner, function_tool
from cafe.assistant import SYSTEM
from cafe.tool_functions import check_stock, get_menu, place_order

agent = Agent(
    name="Order assistant", instructions=SYSTEM, model="gpt-6.2-sol",
    tools=[function_tool(get_menu), function_tool(check_stock), function_tool(place_order)],
)


def ask(request: str) -> str:
    result = Runner.run_sync(agent, request, max_turns=10)
    return result.final_output
