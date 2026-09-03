---
id: lesson-09
slug: designing-effective-tools
title: "Designing Effective Tools"
level: intermediate
order: 9
duration: 20
tags:
  - tool-design
  - descriptions
  - schemas
  - error-handling
  - permissions
summary: "What separates tools an agent uses well from ones it fumbles — descriptions written as the model's interface, schemas that constrain inputs, results that are concise and structured, actionable errors, narrow well-scoped tools over sprawling ones, and building in idempotency and least-privilege from the start."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Write tool **descriptions** and **schemas** the model can use correctly.
- Return **results and errors** that help the model take the next step.
- Choose between **few broad** tools and **many narrow** ones.
- Design for **safety**: least privilege, idempotency, and clear side effects.

# Why It Matters

In Lesson 5 you learned the *mechanics* of tool use. But whether an agent actually succeeds depends far
more on tool *design* than on the loop. A model with badly described tools calls the wrong one, fills
arguments incorrectly, or gets stuck; the same model with well-designed tools feels almost magical.
Tools are the agent's hands — and, like any API, their quality is set at design time.

# Concept Explanation

### The description is the interface

The model chooses which tool to call, and how, almost entirely from the **name** and **description**.
Treat the description as a mini prompt: say what the tool does, *when* to use it (and when not to), what
each parameter means, and any gotchas. "Searches things" is useless; "Searches the product catalog by
keyword and returns up to 10 matching products with price and stock; use for questions about what we
sell" is a spec the model can act on.

### Schemas that constrain

A precise `input_schema` prevents whole classes of mistakes. Use `enum` for fixed choices, mark fields
`required`, add `description`s to parameters, and constrain types and ranges. Add `strict: true` to
guarantee the arguments match the schema exactly. The tighter the schema, the fewer malformed calls.

```python
{
  "name": "create_ticket",
  "description": "Open a support ticket. Use only after confirming the issue with the user.",
  "strict": True,
  "input_schema": {
    "type": "object",
    "properties": {
      "title":    {"type": "string", "description": "Short summary, under 80 chars"},
      "priority": {"type": "string", "enum": ["low", "normal", "high"]},
      "customer_id": {"type": "string", "description": "The Acme customer id, e.g. cus_123"}
    },
    "required": ["title", "priority", "customer_id"],
    "additionalProperties": False
  }
}
```

### Return useful results

What a tool returns is context the model must reason over, so make it **concise and structured**.
Return the fields the model needs, not a raw 5,000-line dump. On failure, return a `tool_result` with
`is_error: true` and an **actionable** message ("No customer with id cus_999; ask the user to
re-check") — a good error lets the model recover; a cryptic stack trace doesn't.

### Few, well-scoped tools

More tools mean more ways to choose wrong, more tokens spent describing them, and more overlap to
confuse the model. Prefer a **small set of clearly distinct** tools. If two tools overlap ("search" and
"find"), merge or rename them. When you genuinely need many tools, don't dump them all in — use a
**tool search** capability to surface the relevant ones on demand.

### Design for safety

Tools are where an agent touches the real world, so bake in guardrails at design time:

- **Least privilege** — give each tool the narrowest scope that works (read-only where possible; a
  `refund` capped at a maximum amount).
- **Idempotency** — design actions so a retry doesn't double-charge or double-send.
- **Explicit side effects** — mark tools that change state, and require confirmation for irreversible
  ones (Lessons 19 and 23).

# Key Terminology

- **Tool description** — the natural-language spec the model uses to choose and fill a tool.
- **Least privilege** — granting a tool only the minimal permissions it needs.
- **Idempotent** — an action safe to repeat without extra effect (e.g. a retried "set status").
- **Side effect** — a change a tool makes to the world (writes, sends, charges).
- **Tool search** — discovering relevant tools on demand instead of loading them all.
- **Actionable error** — a failure message that tells the model how to recover.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Granularity | One broad tool | Several narrow tools | Narrow, distinct tools are easier to choose correctly; avoid overlap either way. |
| Result size | Full raw output | Concise structured fields | Return what the model needs to decide; summarize or paginate the rest. |
| Risky actions | Execute directly | Require confirmation | Read-only can run freely; irreversible or costly actions need a gate. |

# Worked Example

Two designs for the same capability:

```text
Bad:  run_query(sql)             # the model can run ANY SQL — powerful and dangerous, and it
                                 # must know your schema to use it. Errors are raw DB stack traces.

Good: get_orders(customer_id, status?)
      description: "Return a customer's orders, optionally filtered by status
                    (pending|shipped|delivered). Read-only. Use for order questions."
      returns: [{id, status, total, placed_at}]  # concise, structured
      on error: {is_error: true, message: "Unknown customer_id; ask the user to confirm it."}
```

The "good" tool is **scoped** (read-only, one entity), **self-describing** (the model needs no schema
knowledge), and **recoverable** (actionable errors). It's less flexible than raw SQL — and that's
exactly why it's safer and more reliable.

# Real World Analogy

Designing tools is like **labeling the controls in a cockpit**. A panel of unlabeled identical switches
invites mistakes; clearly labeled, well-grouped controls with guards over the dangerous ones let even a
new pilot act confidently. The description is the label, the schema is the shape of the switch (a
toggle can't be set to "maybe"), and the guard over the ejection lever is your confirmation gate on
irreversible actions.

# Examples

## Example 1 — Basic: a description that guides choice

Renaming `data(x)` to `get_weather(location)` with "Current weather for a city; use for weather
questions" makes the model call it at the right times and fill `location` correctly — no code change,
just a better interface.

**Why this works:** the model selects tools by their names and descriptions, so clarity there directly
improves behavior.

## Example 2 — Real-world: scoped database access

Instead of a general `run_query(sql)`, a team ships `get_orders`, `get_customer`, and
`update_shipping_address` — each read- or write-scoped to one purpose. The agent can't accidentally drop
a table, and each tool returns tidy, structured data.

**Why this works:** narrow, purpose-built tools encode your safety and schema knowledge so the model
doesn't have to — and can't misuse.

## Example 3 — Pitfall: overlapping, vague tools

An agent has `search`, `find`, and `lookup`, all vaguely "get information." The model picks
inconsistently and sometimes calls the wrong one, producing confusing results.

**Why this bites:** overlapping tools with fuzzy descriptions push a guessing game onto the model.
Distinct, well-named tools remove the ambiguity.

# Common Mistakes

- **Vague names/descriptions.** The model can't choose well from "does stuff." Write a real spec.
- **Over-powerful tools.** `run_query(sql)` or `run_shell(cmd)` hand the model far more than it needs;
  scope down.
- **Raw, bloated results.** Dumping huge output wastes context and buries the signal. Return
  structured, relevant fields.
- **Unhelpful errors.** "Error 500" tells the model nothing; say what went wrong and how to recover.

# Best Practices

- Write each **description as a mini prompt**: what, when, params, and caveats.
- Constrain inputs with **`enum`/`required`/`strict`**; constrain *power* with least privilege.
- Return **concise, structured** results and **actionable** errors.
- Keep tools **few and distinct**; use tool search when you truly need many.

# Summary

- Tool **descriptions and schemas** are the model's interface — invest in them.
- Return **concise, structured results** and **actionable errors** so the model can proceed or recover.
- Prefer **few, well-scoped, distinct** tools over many overlapping ones.
- Design for **safety** from the start: least privilege, idempotency, and gates on risky actions.

# Flash Cards

Q: What does the model mainly use to decide which tool to call and how?
A: The tool's name and description — so they should read like a spec: what it does, when to use it, what each parameter means, and any caveats.

Q: Why prefer a scoped tool like get_orders over a general run_query(sql)?
A: A scoped tool encodes your schema and safety rules, returns tidy data, and can't be misused to run arbitrary or destructive queries — trading flexibility for reliability and safety.

Q: What should a tool return on failure?
A: A tool_result with is_error true and an actionable message that explains what went wrong and how to recover, rather than a raw stack trace or an empty result.

Q: Why keep the number of tools small and distinct?
A: Overlapping or numerous tools increase wrong-tool choices and token cost; a few clearly distinct tools are easier for the model to select correctly (use tool search when many are truly needed).

Q: What does "least privilege" mean for tool design?
A: Give each tool only the minimal permissions it needs — read-only where possible, and caps on risky actions — so an agent's mistakes have a small blast radius.

Q: Why does idempotency matter for tools with side effects?
A: Agents retry, so an action that's safe to repeat (idempotent) won't double-charge or double-send when a call is retried.

# Exercises

### Easy
Take a tool description you'd write casually ("gets user data") and rewrite it as a proper spec: what it
does, when to use it, and one caveat. List the parameters with types and descriptions.

### Medium
Replace a hypothetical `run_query(sql)` tool with two or three scoped, read-only tools for the same
data. Write their schemas and one actionable error message each.

### Challenging
Design a `refund(order_id, amount)` tool safely: add a maximum amount, make it idempotent (so a retry
can't double-refund), require a confirmation step, and specify what it returns on success and on each
failure mode. Explain each safety choice.

# Further Reading

- Anthropic — *Define tools*: <https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview>
- Anthropic — *Building effective agents* (tool design): <https://www.anthropic.com/engineering/building-effective-agents>
- Anthropic Cookbook — *Tool use*: <https://github.com/anthropics/anthropic-cookbook>
- OpenAI — *Function calling* best practices: <https://platform.openai.com/docs/guides/function-calling>
