---
slug: tool-description-engineering
title: "Writing Intuitive Tool Descriptions"
topic: tool-engineering-mcp
kind: technique
summary: "Engineer high-clarity tool descriptions that specify purpose, parameter semantics, edge-case behavior, and selection boundaries."
tags: [tools, prompting, descriptions, engineering]
related: [input-schema-ergonomics, formatting-tool-results, actionable-tool-errors]
---
> **In one line:** Tool descriptions are active instructions that teach the model when to pick a tool, what arguments it needs, and what return values to expect.

## The idea

In traditional software engineering, docstrings are written for humans who can ask clarifying questions or read implementation code. In agent systems, **tool descriptions are prompt instructions** delivered directly to an attention mechanism.

A poorly written tool description results in two classic failure modes:
1. **Tool Hesitation:** The model avoids calling a necessary tool because the description was too narrow or ambiguous.
2. **Tool Over-invocation:** The model calls an expensive or destructive tool on every turn because the description sounded like a generic catch-all.

High-impact tool descriptions follow a four-part structure:
- **Action:** Exactly what function the tool performs.
- **Trigger Conditions:** Specific scenarios when the model should invoke it.
- **Negative Boundaries:** Scenarios when the model should *not* invoke it (pointing to alternative tools).
- **Return Value Expectations:** What data shape the tool will supply in the observation.

| Vague Description | Production-Engineered Description |
|---|---|
| "Searches for files." | "Search files in the repo using ripgrep. Use for exact string matches. Do NOT use for semantic concept searches; use `semantic_search` instead." |
| "Executes SQL query." | "Execute a read-only SQL query against the analytics database. Always limit results to <= 100 rows. Never execute DROP, UPDATE, or INSERT." |

## See it

A production-grade tool definition with comprehensive prompt steering:

```python
deploy_tool = {
    "name": "trigger_staging_deploy",
    "description": (
        "Triggers an automated deployment of a branch to the staging environment. "
        "WHEN TO USE: Call only after all integration tests have passed and the user "
        "explicitly requests staging deployment. "
        "WHEN NOT TO USE: Never use for production deployments (use `request_prod_deploy`). "
        "RETURNS: A JSON object containing the deployment ID and a live monitoring URL."
    ),
    "input_schema": {
        "type": "object",
        "properties": {
            "branch_name": {
                "type": "string",
                "description": "Git branch name to deploy (e.g. 'feature/auth-fix')"
            }
        },
        "required": ["branch_name"]
    }
}
```

## Go deeper

When equipping an agent with more than five tools, tool selection accuracy drops unless descriptions clearly distinguish overlapping scopes. Adding "WHEN NOT TO USE" clauses provides the negative attention signals necessary for clean classification.

> **Tip:** If your agent persistently selects Tool A instead of Tool B, do not alter the code; update Tool A's description to explicitly state: "For X, do not use this tool; call Tool B."

## Watch out

- Writing single-phrase descriptions like `"Fetches data"` that force the model to hallucinate argument purposes.
- Forgetting to document expected units (e.g. seconds vs milliseconds, bytes vs megabytes).

## Remember

- Tool descriptions function as prompt instructions that directly drive model tool selection.
- Include explicit action verbs, trigger conditions, negative boundaries, and return expectations.
- Delineate overlapping tools clearly to eliminate tool selection ambiguity.
