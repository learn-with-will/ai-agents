---
slug: what-is-an-agent
title: "What Is an AI Agent?"
topic: foundations
kind: concept
summary: "An AI agent wraps an LLM in an execution loop with tools, granting the model dynamic control over how it achieves a goal."
tags: [foundations, agentic, autonomy, llm]
related: [agents-vs-workflows, the-agent-cycle, when-to-use-agents]
---
> **In one line:** An AI agent is a language model running in a loop with tools, deciding its own next steps to accomplish a goal.

## The idea

A standalone large language model (LLM) is fundamentally an input-to-output text predictor. When given a prompt, it returns a single completion and halts. While powerful for drafting or summarizing, it cannot inspect live databases, browse local files, or adapt to runtime errors on its own.

An **AI agent** wraps that model inside an autonomous execution loop and equips it with **tools**—executable functions that read from or act upon the external environment. Crucially, the model directs its own control flow. Instead of following fixed code branches written by a human developer, the model inspects the current state, selects which tool to execute, evaluates the tool output, and determines whether to continue exploring or return a final answer.

| Dimension | Standalone LLM Call | AI Agent System |
|---|---|---|
| **Control Flow** | Fixed single request and response | Autonomous while loop directed by model |
| **Tool Execution** | None (text prediction only) | Calls external APIs, databases, and code |
| **Environment Feedback** | No runtime feedback loop | Inspects tool outputs to inform next step |
| **Autonomy Level** | Zero autonomy | High autonomy over intermediate steps |

## See it

In an agent system, the model is repeatedly queried inside a loop until it decides the task is finished:

```python
def run_agent_turn(client, goal: str, tools: list) -> str:
    messages = [{"role": "user", "content": goal}]
    while True:
        response = client.messages.create(
            model="claude-opus-5",
            max_tokens=1024,
            tools=tools,
            messages=messages,
        )
        if response.stop_reason != "tool_use":
            return response.content[0].text
        
        # Execute tool calls requested by the model
        tool_results = execute_tools(response.content)
        messages.append({"role": "assistant", "content": response.content})
        messages.append({"role": "user", "content": tool_results})
```

## Go deeper

Autonomy is not an all-or-nothing proposition. Systems exist along a continuum from rigid linear pipelines to fully autonomous swarms. The core benefit of an agent is handling branching paths that cannot be anticipated at design time. However, every added degree of autonomy increases token cost, execution latency, and non-deterministic failure modes.

> **Tip:** Start with the simplest architecture that solves your problem. Add agentic autonomy only when hard-coded workflows fail to handle the variability of the task.

## Watch out

- Calling any application that prompts an LLM an agent even when control flow is hard-coded.
- Assuming the model executes tools itself; your application code must execute the requested functions.

## Remember

- An agent combines an LLM, an iterative loop, and executable tools with dynamic control flow.
- The model decides what tools to call and when to terminate based on runtime observations.
- Greater autonomy introduces non-determinism, requiring strict iteration limits and guardrails.
