---
slug: when-to-use-agents
title: "When to Use an Agent (and When Not To)"
topic: foundations
kind: pitfall
summary: "Evaluate task complexity, verification ease, and error tolerance to decide whether an agent is appropriate or an over-engineered risk."
tags: [foundations, trade-offs, decision-making, pitfalls]
related: [what-is-an-agent, agents-vs-workflows, the-agent-cycle]
---
> **In one line:** Use agents for open-ended exploratory problems where verification is easy; use deterministic code or workflows when steps are predictable.

## The idea

Autonomous agents are computationally expensive, inherently non-deterministic, and prone to compounding error chains. Deploying an agent where a simple database query, deterministic pipeline, or single model call suffices introduces unnecessary failure points, high latency, and unpredictable operational costs.

Agents excel when the sequence of operations cannot be known in advance, multiple exploratory attempts are required, and the success criteria can be automatically verified. If the problem space has high blast radius, low tolerance for latency, or strict regulatory requirements, deterministic workflows are mandatory.

| Task Characteristic | Best Architectural Fit | Concrete Example |
|---|---|---|
| **Deterministic Steps** | Standard Code / Workflow | Ingesting invoices and inserting into Postgres |
| **Open-Ended Exploration** | Autonomous Agent | Investigating why a CI integration test failed |
| **Atomic Transformation** | Single Model Call | Summarizing a meeting transcript into bullet points |
| **High Financial Blast Radius** | Human-in-the-Loop Workflow | Executing stock trades or wire transfers |

Consider the difference between automated code formatting and automated bug fixing. Code formatting follows strict AST rules; using an LLM agent to format code is slow, expensive, and error-prone. Conversely, diagnosing a flaky integration test requires reading logs, reproducing errors, inspecting git history, and modifying source files—an open-ended exploratory domain perfectly suited to autonomous agents.

## See it

Before choosing an agent, consider whether automated verification exists in your environment:

```python
# GOOD: Automated test suite provides unambiguous feedback
def test_fixing_agent(source_file: str, failing_test: str):
    iterations = 0
    while iterations < 5:
        diff = agent.generate_patch(source_file, failing_test)
        apply_patch(diff)
        result = run_pytest()
        if result.passed:
            return "Bug resolved and verified!"
        agent.observe(result.stderr)
        iterations += 1
    return "Failed to resolve bug within budget."
```

## Go deeper

The core metric for deciding on an agent is the **verification-to-generation cost ratio**. When generation is difficult (e.g. writing complex code) but verification is fast and reliable (e.g. running a unit test compiler), agents deliver massive value. Conversely, when verification requires human inspection or lacks objective criteria, autonomous loops degrade into hallucinations.

> **Watch out:** Never deploy an autonomous agent to perform write operations in production systems without human confirmation gates or robust permission sandboxes.

## Watch out

- Using an agent to perform data transformation tasks that Python or SQL can execute deterministically in milliseconds.
- Assuming an agent will self-correct on open-ended creative tasks where there is no objective verification signal.

## Remember

- Agents are justified when the solution path is unpredictable and success can be automatically checked.
- Deterministic workflows outperform agents in reliability, latency, and operational expense.
- Evaluate the verification cost: high-value agents pair exploratory generation with automated validation.
