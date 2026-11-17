---
slug: agents-vs-workflows
title: "Agents vs. Workflows vs. Single Calls"
topic: foundations
kind: concept
summary: "Distinguish single model calls, deterministic code workflows, and autonomous agents to choose the simplest architecture for the job."
tags: [foundations, architecture, workflows, design-patterns]
related: [what-is-an-agent, the-agent-cycle, when-to-use-agents]
---
> **In one line:** Workflows follow predetermined code paths written by humans; agents let the model dynamically determine its own execution path.

## The idea

The AI industry frequently conflates agentic workflows with autonomous agents. Anthropic's engineering framework establishes a clear architectural taxonomy:

1. **Single Model Calls:** A single prompt sent to an API producing one completion. Ideal for atomic operations such as classification, entity extraction, language translation, or structured content transformation where no follow-up iteration is needed.
2. **Deterministic Workflows:** Systems where LLMs and external tools are orchestrated through predefined code paths. Engineers write the routing logic, conditional checks, validation rules, and step sequence in traditional code; the LLM handles specific subtasks within those boundaries.
3. **Autonomous Agents:** Systems where the model dynamically directs its own process, chooses which tools to call, and determines how many steps are needed to reach the goal.

| System Pattern | Who Directs the Flow? | Predictability | Best Used When... |
|---|---|---|---|
| **Single Call** | Direct caller | Highest | Task is atomic and self-contained |
| **Workflow** | Software engineer (code) | High | Steps and decision trees are known upfront |
| **Agent** | Language model (runtime) | Moderate / Low | Solution path cannot be scripted in advance |

Workflows are fundamentally deterministic pipelines that leverage machine intelligence at designated choke points. For instance, an automated customer support workflow might route an incoming email by running a classifier prompt, branching into three hard-coded Python functions based on the result. An agent, by contrast, receives the email, reads the company handbook using search tools, investigates account records, and decides on its own when sufficient evidence exists to reply.

## See it

Notice how a workflow scripts the exact transition between stages, whereas an agent loops autonomously:

```python
# WORKFLOW: Predefined deterministic code path
def review_code_workflow(diff: str) -> dict:
    syntax_critique = call_llm(f"Check syntax & typos:\n{diff}")
    security_critique = call_llm(f"Audit security vulnerabilities:\n{diff}")
    return {"syntax": syntax_critique, "security": security_critique}

# AGENT: Dynamic control flow decided by model
def investigate_bug_agent(bug_report: str) -> str:
    messages = [{"role": "user", "content": bug_report}]
    while agent_decides_to_continue(messages):
        tool_action = model_select_action(messages)
        observation = execute_tool(tool_action)
        messages.append(observation)
    return synthesize_final_report(messages)
```

## Go deeper

Most commercial AI products succeed by pairing deterministic workflows with targeted model calls rather than deploying unconstrained agents. Workflows offer predictable latency, reliable unit testing, and controllable API spend. Use workflows as your baseline architecture, graduating to agents only when tasks require exploratory search across unknown environments.

> **Note:** A system with ten sequential LLM prompts is still a workflow, not an agent, as long as your application code dictates the order of execution.

## Watch out

- Deploying an autonomous agent for predictable pipelines that could be written as deterministic code.
- Believing that replacing reliable conditional branches with model decisions improves product quality.

## Remember

- Workflows orchestrate models through fixed code paths written by software engineers.
- Agents grant models runtime authority over loop iteration and tool selection.
- Default to single calls or workflows, adding agentic autonomy only when exploratory flexibility is necessary.
