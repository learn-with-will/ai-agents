---
slug: research-agent-architecture
title: "Architecting an Autonomous Research Agent"
topic: production-and-capstone
kind: pattern
summary: "Architect an end-to-end autonomous research agent combining multi-query search, source evaluation, scratchpad synthesis, and report generation."
tags: [capstone, research-agent, architecture, synthesis]
related: [grounding-and-citation, iterative-evidence-gathering, hardening-the-research-agent]
---
> **In one line:** The Capstone Research Agent integrates multi-query search, source verification, scratchpad note-taking, and grounded report synthesis into an autonomous pipeline.

## The idea

Why is a research task the ultimate capstone for an autonomous agent? Because open-ended research cannot be solved with a rigid deterministic script. The search queries required to answer a question are not knowable in advance: what the agent searches for on step 3 depends entirely on what it discovered on step 1.

The **Capstone Research Agent** architecture unifies the core patterns taught throughout this course into an end-to-end production system:
1. **Planning Phase:** The agent analyzes the user's research goal, breaks it into sub-questions, and formulates initial search queries.
2. **Execution Phase (Search & Read):** The agent invokes search tools, inspects search result snippets, and selects the most relevant URLs to scrape and parse.
3. **Evidence Extraction & Scratchpad:** The agent extracts key factual findings, recording them into an external scratchpad along with exact source URLs.
4. **Gap Analysis & Iteration:** The agent evaluates its accumulated findings against the research goal. If information is missing, it reformulates new queries and loops back.
5. **Synthesis & Grounding:** The agent authors a comprehensive, structured research report with verified inline citations and an explicit bibliography.

| Component | Responsibility | Pattern Implemented |
|---|---|---|
| **Planner & Critic** | Sub-question breakdown & gap analysis | Planning & ReAct loop |
| **Tool Suite** | Web search, page fetching, text extraction | Least privilege & schemas |
| **Scratchpad** | Factual notes with source metadata | Context management & memory |
| **Report Synthesizer** | Grounded brief with inline citations | Output structuring & guardrails |

## See it

The high-level execution loop of the Capstone Research Agent:

```python
class ResearchAgent:
    def __init__(self, search_tool, scrape_tool, llm_client):
        self.search = search_tool
        self.scrape = scrape_tool
        self.client = llm_client
        self.notes = []

    def execute_research(self, topic: str, max_iterations: int = 5) -> str:
        plan = self.create_plan(topic)
        for turn in range(max_iterations):
            query = self.select_next_query(plan, self.notes)
            if not query:
                break  # Research complete!
            results = self.search(query)
            for item in results[:2]:
                content = self.scrape(item["url"])
                facts = self.extract_facts(content, item["url"])
                self.notes.extend(facts)
        return self.synthesize_report(topic, self.notes)

print("Capstone Research Agent blueprint defined.")
```

## Go deeper

Notice the sequence of events during a single research run: the agent first plans and searches, reads and notes evidence into structured memory, reflects on completeness and citation coverage, and only then generates the final grounded report. This structured cadence prevents premature generation and guarantees that every factual assertion is anchored in retrieved evidence.

> **Tip:** Cap the maximum number of search queries and scraped pages per run to enforce predictable latency and prevent runaway token expenditures.

## Watch out

- Allowing the agent to write the final synthesis report before validating that its evidence notes cover all core sub-questions.
- Failing to pass the target URLs into the scratchpad alongside the extracted facts.

## Remember

- Research agents require autonomy because search paths and queries cannot be predetermined.
- Structure research into distinct phases: planning, information retrieval, scratchpad note-taking, and synthesis.
- Every factual claim in the final report must trace directly back to an entry in the research scratchpad.
