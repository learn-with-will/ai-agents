---
slug: the-agent-cycle
title: "The Perceive-Decide-Act-Observe Loop"
topic: foundations
kind: pattern
summary: "Master the four-stage cycle that drives every agent: perceiving context, deciding actions, acting through tools, and observing results."
tags: [foundations, loop, lifecycle, patterns]
related: [what-is-an-agent, agents-vs-workflows, when-to-use-agents]
---
> **In one line:** Every agent advances through a repeating cycle: perceive context, decide an action, act via tool execution, and observe environmental feedback.

## The idea

At the mechanical heart of every autonomous agent is an execution loop modeled after cognitive control loops:

1. **Perceive:** The agent receives the user goal and the accumulated conversation transcript, including previous observations and system instructions.
2. **Decide:** The LLM reasons over the context and determines whether to invoke a tool, request more information, or emit a final response.
3. **Act:** The application runtime catches the model's tool call request and executes the corresponding local or network function.
4. **Observe:** The execution result (data or error message) is appended to the transcript as an environment observation, feeding the next perception stage.

| Cycle Stage | Responsible Party | Primary Input | Primary Output |
|---|---|---|---|
| **Perceive** | Model Context | Full history transcript | Tokenized prompt state |
| **Decide** | LLM Inference | Tokenized prompt | Tool request or final text |
| **Act** | Host Runtime | Tool call parameters | Function invocation |
| **Observe** | Host Runtime | Function return value | Structured tool_result block |

## See it

Here is the four-stage cycle implemented cleanly in Python:

```python
def execute_agent_cycle(client, messages: list, tools: list):
    # 1. PERCEIVE: Transcript passed to model
    response = client.messages.create(
        model="claude-opus-5",
        max_tokens=1024,
        tools=tools,
        messages=messages
    )
    # 2. DECIDE: Inspect stop_reason
    if response.stop_reason == "end_turn":
        return response.content[0].text
    
    # 3. ACT: Execute tool requested in tool_use block
    tool_use = [b for b in response.content if b.type == "tool_use"][0]
    result = run_local_tool(tool_use.name, tool_use.input)
    
    # 4. OBSERVE: Feed result back into transcript
    messages.append({"role": "assistant", "content": response.content})
    messages.append({
        "role": "user",
        "content": [{"type": "tool_result", "tool_use_id": tool_use.id, "content": str(result)}]
    })
```

## Go deeper

The observation phase is critical. If a tool fails with an unhandled exception or returns a vague error like status 500, the model lacks the diagnostic information needed to correct its path. High-performance agents rely on informative observation formatting that explicitly explains what went wrong and suggests parameters to retry.

> **Tip:** Treat the observation stage as writing instructions for the next decision turn. Clear, structured feedback keeps the loop on track.

## Watch out

- Omitting the observation stage by sending responses back to the user before feeding tool results to the model.
- Forgetting to append the assistant's own tool_use content block before appending the tool result.

## Remember

- The agent cycle consists of four continuous phases: Perceive, Decide, Act, and Observe.
- The runtime code performs the Act step by executing functions the model requested.
- Observations must be formatted with diagnostic clarity so the model can adjust its next decision.
