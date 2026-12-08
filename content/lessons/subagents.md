---
slug: subagents
title: "Subagents"
topic: multi-agent
kind: task
summary: "Hand a task to a helper agent with its own context: a delegate tool, a clear brief, a cheaper model, limits, and a short summary back."
goal: "Give the café's lead agent a delegate tool that runs a subagent with its own conversation, tools and limits, and returns only a short summary."
requires: [multi-agent-systems, loop-limits]
api: ["delegate tool", "run_loop()"]
aliases: [subagent-delegation]
tags: [multi-agent, subagents, delegation, python]
related: [multi-agent-systems, agent-communication, orchestrator-workers, project-catering-agent]
---
## Why you need it

> **Key idea:** a subagent is just an agent **called** from another agent's tool.

Lesson 14.1 said a lead agent can hand parts of a job to subagents that work in their own context.
That sounds like new machinery, but you already have every piece. A subagent is the agent loop from
chapter 5, with its own system prompt and tools. The lead agent reaches it the way it reaches
anything else: through a tool.

This lesson builds it for a catering question: "Can we do coffee and a pastry for 40 people today?"
The lead agent hands the drinks and the food to two helpers and puts their answers together.

## A reusable loop

> **Key idea:** a subagent is `run_loop` with a **fresh** messages list.

Lesson 12.1 moved the agent loop into `cafe/tool_loop.py` as `run_loop(system, tools, run_tool,
messages, limits)`, so that any agent can pass in its own prompt and tools. For subagents it needs
one more argument, the model, with Opus as the default:

```python
# cafe/tool_loop.py (the new signature)
def run_loop(system: str, tools: list[ToolParam], run_tool: RunTool,
             messages: list[MessageParam], limits: Limits,
             model: str = "claude-opus-5-5") -> str:
```

Inside, `model=model` replaces the fixed model name in `messages.create`. Nothing else changes.

What makes an agent a *subagent* is the `messages` list you pass in. Give it a new list that holds
only its task, and it sees that task and its own tool results, nothing from the agent that called
it. That one choice gives it its own context.

## The delegate tool

> **Key idea:** the lead agent's tool **runs** a whole agent and returns its final answer.

```python
# cafe/subagents.py (part 1 of 2)
from anthropic.types import MessageParam, ToolParam
from cafe.limits import Limits
from cafe.tool_loop import run_loop
from cafe.tools import TOOLS, run_tool

LOOKUP_TOOLS = [t for t in TOOLS if t["name"] in ("get_menu", "check_stock")]
HELPER_SYSTEM = ("You check Corner Café's menu and stock for a colleague. Use the tools. "
                 "Reply with facts only, in at most five short lines.")
DELEGATE: ToolParam = {
    "name": "delegate", "strict": True,
    "description": ("Give one self-contained task to a helper agent that can read the menu "
                    "and stock. Say what to find, what to return and what to leave out. "
                    "It returns a short summary."),
    "input_schema": {"type": "object", "additionalProperties": False,
                     "properties": {"task": {"type": "string"}}, "required": ["task"]},
}
```

Three choices are worth noticing. The helper gets only the **read-only** tools: it can look things
up but can't order anything. Its system prompt asks for a **short** reply, because that reply is all
the lead agent will read. And the tool's description tells the lead agent how to write a brief.

```python
# cafe/subagents.py (part 2 of 2)
def run_lead_tool(name: str, args: dict) -> str:
    if name == "delegate":
        fresh: list[MessageParam] = [{"role": "user", "content": args["task"]}]
        return run_loop(HELPER_SYSTEM, LOOKUP_TOOLS, run_tool, fresh,
                        Limits(max_steps=6), model="claude-haiku-5-5")
    return f"Unknown tool {name}."
```

The helper runs on **Claude Haiku 5.5**, the smallest current model, with its own step limit. Lookups
are simple, and a cheaper model for simple subtasks is one of the cost levers in chapter 19. The lead
agent stays on Opus, because putting the reports together is the harder part.

## The brief

> **Key idea:** the subagent knows **only** what the brief says.

A subagent can't ask what you meant; it can't even see the customer's message. Anthropic's
multi-agent post found this the hard way. Short instructions like "research the semiconductor
shortage" were "often vague enough that subagents misinterpreted the task or performed the exact
same searches as other agents". Their rule: "Each subagent needs an objective, an output format,
guidance on the tools and sources to use, and clear task boundaries."

For the café, a good brief reads: "Find the drinks on the menu and how many portions of each are
left. Return item, price, portions. Leave out food." That has the objective, the format and the
boundary that keeps it from doing the other helper's work.

## Try it

Run the lead agent with a step limit of its own:

```python
# try_subagents.py
from cafe.limits import Limits
from cafe.subagents import DELEGATE, run_lead_tool
from cafe.tool_loop import run_loop

LEAD = "You plan catering orders for Corner Café. Delegate lookups; then answer in two sentences."
question = "Can we do coffee and a pastry for 40 people today?"
print(run_loop(LEAD, [DELEGATE], run_lead_tool,
               [{"role": "user", "content": question}], Limits(max_steps=6)))
```

This was checked with the course's stand-in model, which plays every model's part from a script.
The lead asked for two `delegate` calls, one for drinks and one for food, and the script gave the
helpers the lookups to make. The stand-in recorded each request the SDK sent:

```text
 1 claude-opus-5-5  messages=1 tools=['delegate']
 2 claude-haiku-5-5 messages=1 tools=['get_menu', 'check_stock']
 3 claude-haiku-5-5 messages=3 tools=['get_menu', 'check_stock']
 4 claude-haiku-5-5 messages=5 tools=['get_menu', 'check_stock']
 5 claude-haiku-5-5 messages=1 tools=['get_menu', 'check_stock']
 6 claude-haiku-5-5 messages=3 tools=['get_menu', 'check_stock']
 7 claude-haiku-5-5 messages=5 tools=['get_menu', 'check_stock']
 8 claude-opus-5-5  messages=3 tools=['delegate']
```

`run_loop` also prints every tool call as it runs; the stand-in's own record of the requests is
the clearer view. Requests 2 to 4 are the drinks helper, 5 to 7 the food helper. Read the `messages` column. Each helper starts at one message, its brief, and grows only with its
own lookups. The lead agent's last request holds just three messages: the question, its two
`delegate` calls, and the two short reports. None of the eight stock results reached it. That is
the compression from lesson 14.1, made visible.

With a real key this costs eight requests for one question; with one agent it would have been about
three. That's the trade from lesson 14.1, in miniature.

## Common mistakes

- **Vague briefs.** "Check the stock" leaves the helper guessing what to check and what to return.
  Give an objective, an output format and a boundary.
- **Giving helpers more tools than they need.** A lookup helper with `place_order` can order by
  mistake. Give each subagent only its own tools.
- **Long subagent replies.** If the helper returns everything it saw, the lead agent's context fills
  up anyway. Ask for a short summary in the helper's prompt.
- **No limits on subagents.** Each helper needs its own step limit; one runaway helper multiplies
  the bill.

## Recap

- A subagent is the normal agent loop, started from inside another agent's tool.
- A new `messages` list per run is what gives each subagent its own context.
- The lead agent writes a brief with an objective, an output format, the tools to use and clear
  boundaries.
- Subagents get only the tools and limits their task needs, and can run on a cheaper model.
- The lead agent reads only the short reports, not the subagents' tool results.

**You now know how to hand work to a subagent.** Next, lesson 14.3 looks at the other ways agents
can share information: handoffs, shared state and messages.
