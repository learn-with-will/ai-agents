---
slug: iterative-evidence-gathering
title: "Iterative Evidence Gathering and Query Reformulation"
topic: production-and-capstone
kind: technique
summary: "Drive multi-step research through iterative query reformulation, citation tracking, and gap analysis across diverse information sources."
tags: [capstone, evidence, search, iteration]
related: [research-agent-architecture, grounding-and-citation, the-react-pattern]
---
> **In one line:** Advance complex research by iteratively analyzing knowledge gaps, reformulating search queries, and cross-referencing diverse sources.

## The idea

Naïve research agents fail because they execute a single broad search query (e.g. `autonomous agents market analysis`), read the top 3 snippets, and immediately attempt to write an exhaustive report. The resulting output is shallow, generic, and uninformative.

Expert human researchers work **iteratively**:
1. **Initial Exploration:** Issue a broad search query to discover the primary terminology, key players, and major debates.
2. **Gap Analysis:** Inspect accumulated evidence against the research outline to identify what critical information is missing.
3. **Query Reformulation:** Formulate specific, targeted search queries to fill those exact gaps (e.g. replacing a generic query with `ACME Corp annual recurring revenue Q3 2024 earnings call`).
4. **Source Triangulation:** Cross-reference claims across multiple independent sources to verify accuracy before accepting facts into the permanent scratchpad.

```text
[Initial Broad Search] ──> [Extract Findings into Notes]
                                    │
                                    ▼
                         [Perform Gap Analysis]
                                    │
            ┌───────────────────────┴───────────────────────┐
            ▼                                               ▼
   [Information Missing]                         [All Questions Satisfied]
Reformulate targeted query                     Proceed to final synthesis
(e.g. specific entity/metric)
```

## See it

Implementing an automated gap analysis and query reformulation prompt:

```python
GAP_ANALYSIS_PROMPT = '''Analyze the current research progress against the goal.
Research Goal: {goal}

Current Verified Notes:
{notes}

Evaluate:
1. Which aspects of the research goal are fully satisfied with strong evidence?
2. What specific facts or data points are still missing?
3. Formulate the single best search query to find the missing information.

Emit JSON:
{
  "is_complete": false,
  "missing_aspects": ["Specific pricing tiers for enterprise tier"],
  "next_search_query": "ACME Enterprise tier seat minimum annual pricing"
}'''

print("Iterative gap analysis and query reformulation prompt initialized.")
```

## Go deeper

Notice how iterative query reformulation bridges the gap between high-level user directives and low-level search engines. Users rarely provide all the technical search terms needed to locate obscure documents. By evaluating intermediate findings and dynamically generating precise search phrases, the agent navigates complex information spaces far more effectively than any single-shot search prompt.

> **Tip:** Keep a list of previously executed search queries to prevent the agent from reformulating synonyms of queries that already yielded zero relevant results.

## Watch out

- Allowing the agent to endlessly search without terminating; enforce a strict limit of 3 to 6 search cycles.
- Accepting a claim as established fact when it appears only on an unverified blog without secondary corroboration.

## Remember

- Complex research requires iterative cycles of retrieval, gap analysis, and query reformulation.
- Inspect accumulated scratchpad notes to determine exactly what facts are still missing.
- Cap iteration loops to balance depth of research with token budgets and execution latency.
