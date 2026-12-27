---
slug: subagents
title: "Subagents"
topic: multi-agent
kind: task
summary: "Hand a task to a helper agent with its own conversation: a delegate tool, a clear task, limits, and a short report back."
goal: "Give the café's lead agent a tool that runs a subagent with its own conversation, tools and limits, and returns only a short report."
requires: [multi-agent-systems, loop-limits]
youtube: sveByVT1M3Y
youtubeLength: "2:41"
api: ["delegate", "run_loop()"]
aliases: [subagent-delegation]
tags: [multi-agent, subagents, delegation, python]
related: [multi-agent-systems, agent-communication, orchestrator-workers, project-catering-agent]
---
## Why you need it

A customer asks: "Can we do coffee and a pastry for 40 people today?" The answer needs the menu and the stock of several items. The catering agent could
look everything up itself, or hand the lookups to helpers and read two short reports.

That sounds like new machinery, but you already have the parts. A subagent is the agent loop from chapter 5 with its own instructions and tools. The lead
agent starts it through a tool.

> **Subagent:** an agent that another agent starts for one task, and that returns only its final answer.

## The delegate tool

```python
# cafe/subagents.py
from typing import Any
from cafe.config import get_model
from cafe.limits import Limits
from cafe.tool_loop import run_loop
from cafe.tools import TOOLS, run_tool, tool

LOOKUP_TOOLS = [t for t in TOOLS if t["name"] in ("get_menu", "check_stock")]
HELPER_SYSTEM = ("You check Corner Café's menu and stock for a colleague. Call get_menu first: words "
                 "such as 'coffee' or 'pastry' are not item names. Then check the stock of every "
                 "item that fits. Reply with facts only, in at most five short lines.")
DELEGATE = tool(
    "delegate",
    "Give one self-contained task to a helper agent that can read the menu and stock. Say "
    "what to find, what to return and what to leave out. It returns a short summary.",
    task={"type": "string", "description": "The whole task. The helper sees nothing else."})


def run_lead_tool(name: str, args: dict[str, Any]) -> str:
    print("  [helper starts]", args["task"])
    return run_loop(HELPER_SYSTEM, LOOKUP_TOOLS, run_tool, [args["task"]],
                    Limits(max_steps=6, max_seconds=120), get_model(small=True))
```

- `run_loop` gets a new list that holds only the task. That gives the helper its own conversation.
- The helper has two tools, and both only read. It can't order anything.
- Its instructions ask for a short answer, because the lead agent will read all of it.
- It has a step limit of its own, and it uses the smaller model. Lookups are easy.

## The brief

The helper knows only what is in the task. It can't see the customer's message, and it can't ask what you meant. Anthropic's
[article on its research system](https://www.anthropic.com/engineering/multi-agent-research-system) reports that vague tasks led helpers to repeat each
other's work or leave gaps. It lists what a good task contains: a goal, the form of the answer, hints about tools and sources, and clear limits.

At the café: "Find the drinks on the menu and how many portions of each are left. Return item, price and portions. Leave out food."

The lead agent writes the task, so it needs to know this. That is why the tool's description says "what to find, what to return and what to leave out".

## Try it

```python
# try_subagents.py
from cafe.limits import Limits
from cafe.model import Message, Reply
from cafe.subagents import DELEGATE, run_lead_tool
from cafe.tool_loop import run_loop

LEAD = ("You plan catering orders for Corner Café. Delegate every lookup, one task for the "
        "drinks and one for the food. Then answer in two sentences.")
messages: list[Message] = ["Can we do coffee and a pastry for 40 people today?"]
print(run_loop(LEAD, [DELEGATE], run_lead_tool, messages, Limits(max_steps=6, max_seconds=240)))
print("tokens the lead read per request:",
      [m.input_tokens for m in messages if isinstance(m, Reply)])
```

With `qwen3:8b` as the lead agent and as the helpers:

```text
  [helper starts] Check the menu and stock for available coffee options and their quantities.
  [tool] get_menu({}) -> {"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
  [tool] check_stock({'item': 'latte'}) -> 40 latte left.
  [tool] check_stock({'item': 'flat white'}) -> 40 flat white left.
  [tool] delegate({'task': 'Check the menu and stock for available coffee options and their quantities.'}) -> Latte: 40 portions left.   [...]
  [helper starts] Check the menu and stock for available pastry options and their quantities.
  [tool] get_menu({}) -> {"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
  [tool] check_stock({'item': 'scone'}) -> 0 scone left.
  [tool] check_stock({'item': 'croissant'}) -> 12 croissant left.
  [tool] delegate({'task': 'Check the menu and stock for available pastry options and their quantities.'}) -> scone: 0 left.   [...]
The coffee options (latte and flat white) have exactly 40 portions available, which matches your request. However, only 12 croissants are in stock for pastries, falling short of the 40 needed.
tokens the lead read per request: [216, 931]
```

The lead agent gave each helper its own half: coffee and pastry. The helpers made six tool calls between them, and the lead agent read none of those results. It saw only the two reports, so its second request had 931 tokens. The first had 216. The answer is nearly right. There are 12 croissants for 40 people, and the lattes and flat whites would cover them twice, since there are 40 of each.

In our first try, the helper's instructions didn't mention `get_menu`. The lead agent asked for "coffee", the helper checked the stock of "coffee", and reported that there was none. Now the helper reads the menu first.

Then compare with a single agent. Run the same question with `LOOKUP_TOOLS` directly, and count the requests and tokens. For a question this small, the
single agent usually wins.

## In agent SDKs

The SDKs from lesson 5.4 have this built in. In OpenAI's
[Agents SDK](https://openai.github.io/openai-agents-python/tools/), `agent.as_tool()` turns an agent into a tool for another. Google's
[ADK](https://adk.dev/agents/multi-agents/) has sub-agents and an agent tool. The idea is the same as in our 20 lines.

## Common mistakes

- Vague tasks, such as "check the stock". Say what to return and what to leave out.
- Giving a helper more tools than its task needs.
- Long reports. The lead agent's conversation then fills up after all.
- Helpers without a limit of their own.
- Forgetting the customer's conditions. If ten guests are vegan, the task has to say so.

## Recap

- A subagent is an agent loop that runs inside another agent's tool.
- A new list of messages gives it its own conversation.
- A good task names the goal, the form of the answer and the limits.
- Give helpers only the tools they need, a step limit and, if that is enough, a smaller model.
- The lead agent reads only the short reports.

Next, lesson 14.3 looks at other ways agents pass on work.
