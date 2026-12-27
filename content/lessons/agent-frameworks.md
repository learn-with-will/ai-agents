---
slug: agent-frameworks
title: "Agent frameworks"
topic: deployment
kind: task
summary: "Build one helper for sales questions with four frameworks, see what each brings and which models it accepts, and decide if you need one."
goal: "Build a small agent with a framework, compare four of them, and decide what a framework gives you and what it costs."
requires: [agent-platforms, least-privilege]
youtube: YhH-jfgqIwM
youtubeLength: "2:42"
api: ["Agent", "LlmAgent", "StateGraph"]
tags: [deployment, frameworks, langgraph, agents-sdk, adk]
related: [agent-platforms, managed-agents, least-privilege, human-approval]
aliases: [claude-agent-sdk]
---
## Why you need it

The café's till saves one file of orders per day. The owner keeps asking questions such as "How many lattes did we sell on Monday?" You could use your own loop again. This time, let's see what a framework does for you, and what you have to learn for it.

> **Agent framework:** a library with ready-made parts for building agents, such as a loop, sessions, several agents, approval and tracing.

## The tools

Two ordinary functions that read the files:

```python
# cafe/sales_tools.py
from pathlib import Path

SALES = Path(__file__).parent.parent / "sales"  # one CSV file of orders per day


def list_days() -> str:
    """List the days for which there is a sales file."""
    return "\n".join(p.stem for p in sorted(SALES.glob("*.csv")))


def portions_sold(day: str, item: str) -> str:
    """How many portions of one item were sold on one day.

    Args:
        day: The day as YYYY-MM-DD, from list_days.
        item: A menu item, for example "latte".
    """
    path = SALES / f"{day}.csv"
    if path.parent != SALES or not path.exists():
        return f"There is no sales file for {day}."
    rows = [line.split(",") for line in path.read_text(encoding="utf-8").splitlines()[1:]]
    return str(sum(int(quantity) for _, name, quantity, _ in rows if name == item))
```

The model never adds up numbers. The function does.

## Four frameworks

The same helper in three frameworks that run the loop for you:

```python
# cafe/office_openai.py
from agents import Agent, Runner, function_tool
from cafe.sales_tools import list_days, portions_sold

agent = Agent(
    name="Back office", model="gpt-6.2-sol",
    instructions="You answer questions about Corner Café's sales. Use the tools.",
    tools=[function_tool(list_days), function_tool(portions_sold)])


def ask(question: str) -> str:
    return Runner.run_sync(agent, question, max_turns=10).final_output
```

```python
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
```

```python
# cafe/office_claude.py
import asyncio
from claude_agent_sdk import ClaudeAgentOptions, ResultMessage, query
from cafe.sales_tools import SALES

OPTIONS = ClaudeAgentOptions(
    model="claude-opus-5-6", max_turns=10, cwd=str(SALES),
    system_prompt="You answer questions about Corner Café's sales from the CSV files here.",
    allowed_tools=["Read", "Glob", "Grep"],  # these run without asking
    disallowed_tools=["Bash", "Write", "Edit"],  # these are taken away
    permission_mode="dontAsk",  # anything else is refused
)


async def ask_async(question: str) -> str:
    async for message in query(prompt=question, options=OPTIONS):
        if isinstance(message, ResultMessage):
            return message.result or f"stopped: {message.subtype}"
    return "no result"


def ask(question: str) -> str:
    return asyncio.run(ask_async(question))
```

In the fourth, LangGraph, you build the loop from parts. First the tools:

```python
# cafe/office_langgraph.py (part 1 of 3)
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
```

Then the steps. Each one takes the state and returns a new one:

```python
# cafe/office_langgraph.py (part 2 of 3)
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
```

And the connections between them:

```python
# cafe/office_langgraph.py (part 3 of 3)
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
```

The four think in different terms:

- **OpenAI Agents SDK**: agents, tools and handoffs. You describe the agent, and the runner does the rest.
- **Google ADK**: agents, sessions and events. Every run belongs to a session.
- **LangGraph**: a graph. You draw the steps and the connections between them. Our loop becomes two steps, `think` and `act`, and a decision. That is more code, but every step is visible, and you can add your own anywhere.
- **Claude Agent SDK**: the agent behind Claude Code as a library. It brings its own tools for files and commands, so ours aren't needed. Take away the tools it shouldn't have: `allowed_tools` only says what runs without asking.

There are more, such as [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/) and [Pydantic AI](https://ai.pydantic.dev/).

## Which models they accept

| Framework | Models |
|---|---|
| [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/models/) | OpenAI, and others through adapters |
| [Google ADK](https://adk.dev/agents/models/) | Gemini, and others through connectors |
| [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) | any, since you write the step that calls the model |
| [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) | Claude |

"Others" often work with fewer features. Test the ones you need.

## Try it

The LangGraph version uses the course's own model interface, so it runs with any provider:

```python
# try_office.py
from cafe.office_langgraph import ask

print(ask("How many lattes did we sell on 7 December 2026?"))
```

With `qwen3:8b`:

```text
  [tool] list_days({}) -> 2026-12-07
  [tool] portions_sold({'day': '2026-12-07', 'item': 'latte'}) -> 2
We sold 2 lattes on 7 December 2026.
```

The agent first asked which days have a file, then called the function that counts. The number comes from code.

Install what you need with `pip install langgraph`, `openai-agents`, `google-adk` or `claude-agent-sdk`. We checked the other three against their packages. We didn't run them with their providers' models.

## What you gain and what you give

A framework saves work when you need several of its parts: saved conversations, approval, tracing, several agents. In return:

- you learn its terms and follow its updates, and some change quickly;
- a mistake can be in your code, in the framework or in how the two fit;
- moving to another framework later means rewriting.

Anthropic's article on [building agents](https://www.anthropic.com/engineering/building-effective-agents) advises starting with direct requests to the model, and understanding the code underneath if you do use a framework. After chapter 5, you do.

## Common mistakes

- Choosing by popularity. Write down which parts you need, and compare those.
- Assuming that all tools are off unless you allow them. Read how the framework treats built-in tools.
- Leaving its step limit at the default.
- Hiding business rules inside the framework. Keep them in your own functions, as `portions_sold` does, and you can take them with you.

## Recap

- A framework brings a loop and many parts around it.
- The same helper needs a few lines in one framework and a graph in another.
- Some frameworks work with many providers' models, and some with one.
- Keep your tools as plain functions, so that they work anywhere.
- Start without a framework, and add one when you need its parts.

Next, lesson 20.3 leaves the whole agent to a provider.
