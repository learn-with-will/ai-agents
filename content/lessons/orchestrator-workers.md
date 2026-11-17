---
slug: orchestrator-workers
title: "The Orchestrator-Workers Architectural Pattern"
topic: workflows-and-multi-agent
kind: pattern
summary: "Coordinate complex multi-source tasks using a central Orchestrator that spawns parallel Worker agents and synthesizes their findings."
tags: [workflows, orchestration, parallel, workers]
related: [prompt-chaining, routing-and-classification, evaluator-optimizer]
---
> **In one line:** A central Orchestrator dynamically decomposes a task, delegates subtasks to parallel Workers, and synthesizes their outputs.

## The idea

When an agent task requires broad exploration across multiple independent domains—such as researching a company across financial filings, news articles, and product reviews—running a single agent sequentially is painfully slow.

The **Orchestrator-Workers** pattern establishes a hierarchical coordination topology:
1. **The Orchestrator:** An intelligent planner model analyzes the high-level objective and dynamically determines what subtasks are needed.
2. **The Workers:** The orchestrator spawns multiple independent worker tasks. Each worker runs in its own isolated context with domain-specific tools, executing concurrently.
3. **The Synthesis:** The orchestrator collects the completed artifacts from all workers, resolves contradictions, and synthesizes the unified final deliverable.

| Component | Responsibility | Context Isolation | Tools Provided |
|---|---|---|---|
| **Orchestrator** | Planning, delegation, synthesis | Sees high-level plan & worker summaries | Delegation & synthesis tools |
| **Worker 1 (SEC Filings)** | Ingest 10-K filings | Clean isolated 10-K context | EDGAR financial search |
| **Worker 2 (Tech News)** | Search tech blogs | Clean isolated news context | Web search & scraper |

## See it

Orchestrator delegating subtasks to parallel workers in Python:

```python
from concurrent.futures import ThreadPoolExecutor

def run_orchestrator(client, company_name: str) -> str:
    # 1. Orchestrator plans subtasks
    plan = ["Analyze financial 10-K reports", "Audit recent executive leadership changes"]
    
    # 2. Spawn worker tasks in parallel
    def run_worker(subtask_goal):
        return client.messages.create(
            model="claude-sonnet-5",
            max_tokens=1000,
            messages=[{"role": "user", "content": f"Investigate for {company_name}: {subtask_goal}"}]
        ).content[0].text
        
    with ThreadPoolExecutor(max_workers=2) as executor:
        findings = list(executor.map(run_worker, plan))
        
    # 3. Orchestrator synthesizes findings
    synth_prompt = f"Synthesize these research findings into an executive memo:\n\n" + "\n\n".join(findings)
    final_memo = client.messages.create(
        model="claude-opus-5",
        max_tokens=2000,
        messages=[{"role": "user", "content": synth_prompt}]
    )
    return final_memo.content[0].text
```

## Go deeper

The critical superpower of Orchestrator-Workers is **context hygiene**. If Worker 1 ingests 80,000 tokens of raw financial tables, those tokens are contained within Worker 1's isolated session. Only Worker 1's concise 500-word summary is returned to the Orchestrator, completely shielding the main planner from context bloat.

> **Tip:** Do not let workers delegate to other sub-workers recursively unless strictly necessary. Two tiers of hierarchy is optimal; three or more introduces severe coordination deadlocks.

## Watch out

- Spawning workers for sequential tasks that depend directly on each other's outputs; workers must be largely independent.
- Allowing workers to return raw, unsummarized dumps to the orchestrator, blowing up the synthesis context.

## Remember

- The Orchestrator plans subtasks, spawns parallel Workers, and synthesizes the final output.
- Workers execute in parallel, dramatically cutting wall-clock execution time.
- Worker context isolation protects the central orchestrator from context bloat and noise.
