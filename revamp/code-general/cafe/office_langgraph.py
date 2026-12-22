# cafe/office_langgraph.py
from typing import Any, TypedDict
from langgraph.graph import END, START, StateGraph
from cafe.config import get_model
from cafe.model import Message, Reply
from cafe.sales_tools import list_days, portions_sold
from cafe.tool_loop import run_call
from cafe.tools import tool

SYSTEM = "You answer questions about Corner Café's sales. Use the tools."
TEXT = {"type": "string", "description": "As text."}
TOOLS = [tool("list_days", "List the days for which there is a sales file."),
         tool("portions_sold", "How many portions of one item were sold on one day "
              "(YYYY-MM-DD, from list_days).", day=TEXT, item=TEXT)]


class State(TypedDict):
    messages: list[Message]


def run_tool(name: str, args: dict[str, Any]) -> str:
    return list_days() if name == "list_days" else portions_sold(**args)


def think(state: State) -> State:
    return {"messages": state["messages"] + [get_model().reply(SYSTEM, state["messages"], TOOLS)]}


def act(state: State) -> State:
    last = state["messages"][-1]
    assert isinstance(last, Reply)
    return {"messages": state["messages"] + [[run_call(c, run_tool) for c in last.tool_calls]]}


def next_step(state: State) -> str:
    last = state["messages"][-1]
    return "act" if isinstance(last, Reply) and last.stop == "tools" else END


graph = StateGraph(State)
graph.add_node("think", think)
graph.add_node("act", act)
graph.add_edge(START, "think")
graph.add_conditional_edges("think", next_step)
graph.add_edge("act", "think")
app = graph.compile()


def ask(question: str) -> str:
    last = app.invoke({"messages": [question]}, {"recursion_limit": 20})["messages"][-1]
    return last.text
