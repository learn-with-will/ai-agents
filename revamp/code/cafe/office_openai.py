# cafe/office_openai.py
from agents import Agent, Runner, function_tool
from cafe.sales_tools import list_days, portions_sold

agent = Agent(
    name="Back office", model="gpt-6.2-sol",
    instructions="You answer questions about Corner Café's sales. Use the tools.",
    tools=[function_tool(list_days), function_tool(portions_sold)])


def ask(question: str) -> str:
    return Runner.run_sync(agent, question, max_turns=10).final_output
