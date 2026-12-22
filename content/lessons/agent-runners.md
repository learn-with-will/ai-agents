---
slug: agent-runners
title: "Agent runners"
topic: agent-loop
kind: task
summary: "Let an SDK run the agent loop: the same three functions in OpenAI's Agents SDK, Google's ADK and Anthropic's Tool Runner, and what you give up."
goal: "Turn functions into tools with an agent SDK, run the café's order with its runner, and decide when to keep your own loop."
requires: [the-agent-loop, loop-limits]
api: ["Runner", "tool_runner", "max_turns"]
aliases: [sdk-tool-runner, tool-runner]
tags: [agent-loop, runner, agents-sdk, adk, python]
related: [the-agent-loop, loop-limits, human-approval, agent-frameworks]
---
## Why you need it

Lessons 5.1 to 5.3 built the loop by hand: send, check, run the tools, add the results, repeat, stop at a
limit. Writing it once shows you how an agent works. In every new project, the loop looks nearly the same.

So providers offer a finished version. You hand over the tools and the instructions, and their code runs the
loop.

> **Runner:** the part of an agent SDK that runs the agent loop for you.

OpenAI's Agents SDK and Google's Agent Development Kit (ADK) both have a class named `Runner`. Anthropic's
Python package has a Tool Runner, still in beta as of December 2026.

## Tools as functions

In lesson 4.2, each tool had two parts: a definition for the model and code that runs. With these packages
you write an ordinary function, and they build the definition from it:

```python
# cafe/tool_functions.py
from cafe.tools import run_tool


def get_menu() -> str:
    """List every item on today's menu with its price in euros."""
    return run_tool("get_menu", {})


def check_stock(item: str) -> str:
    """How many portions of one menu item are left today.

    Args:
        item: A menu item, for example "latte".
    """
    return run_tool("check_stock", {"item": item})


def place_order(item: str, quantity: int) -> str:
    """Order a quantity of one menu item. Check stock first.

    Args:
        item: A menu item, for example "latte".
        quantity: How many, 1 or more.
    """
    return run_tool("place_order", {"item": item, "quantity": quantity})
```

The function's name becomes the tool's name. The text in triple quotes, the **docstring**, becomes the
description. The type hints, such as `item: str`, become the schema. So the docstring matters: the model
reads it.

## Three runners

The same three functions work in all three packages:

```python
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
```

```python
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
```

```python
# cafe/runner_claude.py
import anthropic
from anthropic import beta_tool
from cafe.assistant import SYSTEM
from cafe.tool_functions import check_stock, get_menu, place_order

client = anthropic.Anthropic()


def ask(request: str) -> str:
    runner = client.beta.messages.tool_runner(
        model="claude-opus-5-6", max_tokens=16000, max_iterations=10, system=SYSTEM,
        tools=[beta_tool(get_menu), beta_tool(check_stock), beta_tool(place_order)],
        messages=[{"role": "user", "content": request}],
    )
    final = runner.until_done()
    return "".join(b.text for b in final.content if b.type == "text")
```

Install the one you want with `pip install openai-agents`, `pip install google-adk` or `pip install anthropic`.
The ADK version is longer because ADK always works with sessions and events, even for a single question.

Each has its own name for the step limit from lesson 5.3:

| Package | Step limit |
|---|---|
| OpenAI Agents SDK | `max_turns` |
| Google ADK | `max_llm_calls` |
| Anthropic Tool Runner | `max_iterations` |

You aren't tied to one provider's models. The Agents SDK and ADK both document how to use other models,
including local ones. The Tool Runner works with Claude.

## Try it

Run your version with the order from lesson 5.1:

```bash
python -c "from cafe.runner_openai import ask; print(ask('Two lattes and a scone, please.'))"
```

We ran all three with the same scripted replies. Each sent three requests, ran the two stock checks and the
order, and returned the same answer as our own loop. We also ran the Agents SDK with `qwen3:8b` on Ollama and
the message "One tea, please." It placed the order:

```text
Your order has been placed! 🍵
**Item:** Tea
**Quantity:** 1
**Total:** 2.20 €

Let me know if you need anything else! 😊
```

To do that, give the agent a model that points at Ollama:

```python
# try_agents_ollama.py
from agents import OpenAIResponsesModel, set_tracing_disabled
from openai import AsyncOpenAI
from cafe import runner_openai

set_tracing_disabled(True)
local = AsyncOpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")
runner_openai.agent.model = OpenAIResponsesModel(model="qwen3:8b", openai_client=local)
print(runner_openai.ask("One tea, please."))
```

The first lines switch off tracing, which otherwise sends a record of each run to OpenAI (lesson 18.1).

## A runner or your own loop

| Choose | When |
|---|---|
| A runner | your tools are plain functions and the standard loop is enough |
| Your own loop | you want to see and control every step |

A runner saves code and handles details such as parallel calls and failed tools. In return, you depend on the
package, you have to learn its terms, and it can be harder to see what was sent to the model. When something
goes wrong, knowing how the loop works helps you either way.

This course keeps its own loop, because later chapters add approvals and tracing inside it. The packages have
their own ways to do that, and lesson 20.2 compares them.

## Common mistakes

- Vague docstrings. "Does stock stuff" is all the model would know about the tool.
- Relying on the default limit without knowing it. Set the step limit yourself.
- Choosing a package before you know what you need. Start with your own loop, and switch when it gets in
  your way.

## Recap

- A runner is a finished agent loop inside an SDK.
- You write functions, and the package builds the tool definitions from names, docstrings and type hints.
- OpenAI, Google and Anthropic each offer one. All three did the café's order with the same functions.
- Set the step limit yourself.
- Keep your own loop when you need to control every step.

Next, project 5.5 puts chapters 2 to 5 together.

Sources, checked 22 December 2026: [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/running_agents/),
[Google ADK](https://adk.dev/runtime/),
[Anthropic Tool Runner](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner).
