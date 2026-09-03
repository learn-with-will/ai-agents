---
id: lesson-19
slug: guardrails-and-safety
title: "Guardrails and Safety"
level: advanced
order: 19
duration: 22
tags:
  - guardrails
  - safety
  - least-privilege
  - human-in-the-loop
  - sandboxing
summary: "Keeping an autonomous agent from causing harm — validating inputs and outputs, scoping tools with least privilege, sandboxing side effects, requiring human approval for high-impact or irreversible actions, and layering these defenses so that no single failure lets the agent do real damage."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Explain why **guardrails** are essential once an agent can act.
- Apply **input**, **output**, and **action** guardrails.
- Use **least privilege**, **sandboxing**, and **human-in-the-loop** approval.
- Layer defenses so no single failure causes real harm (**defense in depth**).

# Why It Matters

A chatbot that says something wrong is embarrassing; an **agent** that *does* something wrong — deletes
data, sends a bad email, issues a huge refund — causes real damage. The more autonomy and tools an agent
has, the larger its **blast radius**. Guardrails are the engineering that keeps a capable agent's
inevitable mistakes small and recoverable. They're not optional polish; they're what makes it
responsible to deploy an agent at all. (Prompt injection — a specific, adversarial threat — gets its own
lesson next.)

# Concept Explanation

### Three places to put guardrails

- **Input guardrails** — validate and scope what comes in. Reject out-of-scope or malformed requests,
  strip or flag suspicious content, and enforce limits before the agent acts.
- **Output guardrails** — check what the agent produces before it's used or shown: validate structure
  (schema), screen for policy violations or leaked secrets, and block or revise unsafe outputs.
- **Action guardrails** — constrain what the agent can *do*. This is the most important layer, because
  actions have consequences.

### Least privilege and permissions

Give each tool the **narrowest** capability that works: read-only where possible, scoped credentials,
caps on amounts (a `refund` capped at $X), allow-lists for destinations. An agent can't misuse a power
it was never given — so don't grant powers "just in case." This directly shrinks the blast radius.

### Sandboxing side effects

Run risky actions in an **isolated** environment: a sandbox for code execution, a staging database, a
dry-run mode that shows what *would* happen without doing it. Isolation means a mistake is contained
rather than loose in production.

### Human-in-the-loop

For **high-impact or irreversible** actions — large payments, deleting records, sending external
communications — require a **human approval** step. The agent proposes; a person confirms. This is the
single most effective guardrail for consequential actions, trading a little autonomy for a lot of
safety.

### Defense in depth

No single guardrail is perfect, so **layer** them: input validation *and* least-privilege tools *and*
sandboxing *and* human approval *and* monitoring (Lesson 21). If one layer misses, another catches. Also
cap **autonomy** itself: limit loop iterations, spend, and time (Lesson 6) so a stuck or misled agent
stops instead of spiraling.

# Key Terminology

- **Guardrail** — a control that constrains what an agent can receive, produce, or do.
- **Blast radius** — the scope of damage a mistaken action can cause.
- **Least privilege** — granting only the minimal permissions needed.
- **Sandboxing** — isolating actions so mistakes don't affect production.
- **Human-in-the-loop (HITL)** — requiring human approval before an action proceeds.
- **Defense in depth** — layering multiple independent guardrails.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Risky actions | Auto-execute | Require human approval | Approval for irreversible/high-impact actions; auto only for low-risk, reversible ones. |
| Tool scope | Broad, flexible | Least privilege | Least privilege by default; broaden only with a clear, justified need. |
| Unsafe output | Block | Warn and allow | Block for genuine harm/policy violations; warn where a human is reviewing anyway. |

# Worked Example

A refund agent, wrapped in guardrails:

```text
Input:   validate the order id exists and belongs to this customer; reject otherwise.
Action:  refund tool is capped at $200 and is idempotent (a retry can't double-refund).
HITL:    refunds over $200 create a request a human approves — the agent cannot execute them.
Output:  the confirmation message is checked for leaked internal notes before being sent.
Audit:   every refund (proposed and executed) is logged with who/what/when.
Limits:  the loop is capped; the agent can't issue more than N refunds per session.
```

Now suppose the model is tricked into attempting a $5,000 refund. **Every layer resists**: the cap
blocks the amount, the human-approval gate stops it, and the audit log flags it. No single mistake — or
attack — is enough to cause the harm. That's defense in depth.

# Real World Analogy

Guardrails are the **safety systems around a powerful machine**. A table saw has a blade guard, a
riving knife, a push stick, and an emergency stop — not because any one is expected to fail, but because
layering them means a lapse in one doesn't cost a finger. Giving an agent tools is handing it a power
tool; you add the guards *before* you switch it on. And for the truly dangerous cuts, you keep a human's
hand on the switch (human-in-the-loop).

# Examples

## Example 1 — Basic: output validation

Before sending an agent's reply, a guardrail checks it against a schema and screens for anything that
looks like a leaked API key or internal note. Unsafe outputs are blocked and regenerated.

**Why this works:** a cheap output check catches structural and content problems before they reach a
user or downstream system.

## Example 2 — Real-world: approval for high-value actions

A finance agent can categorize and reconcile freely, but any transfer over a threshold generates an
approval request a human must confirm. The agent stays useful for the bulk of the work while a person
guards the consequential edge.

**Why this works:** human-in-the-loop concentrates scarce human attention exactly where the stakes are
highest.

## Example 3 — Pitfall: the over-permissioned agent

An agent is given a database admin credential "for convenience." A single bad tool call — from a model
error or an injection — drops a production table. Nothing stopped it because nothing was scoped.

**Why this bites:** without least privilege, one mistake is catastrophic. Scope credentials down so the
worst case is survivable.

# Common Mistakes

- **Over-permissioning.** Broad credentials turn small errors into disasters; scope everything down.
- **No approval on irreversible actions.** Deleting, paying, or sending externally should gate on a
  human.
- **Guardrails only in the prompt.** "Please be careful" isn't enforcement; validate and constrain in
  code.
- **A single layer.** One control will eventually fail; layer independent defenses.

# Best Practices

- Put guardrails at **input, output, and action** layers; make actions the strictest.
- Default to **least privilege**; cap amounts, scope credentials, allow-list destinations.
- **Sandbox** risky actions and require **human approval** for high-impact/irreversible ones.
- **Layer** defenses (defense in depth) and cap **autonomy** (iterations, spend, time); audit
  everything.

# Summary

- Once an agent can **act**, guardrails keep its mistakes small and recoverable.
- Guard at three layers — **input, output, and action** — with actions the most tightly controlled.
- Use **least privilege**, **sandboxing**, and **human-in-the-loop** for consequential actions.
- **Layer** independent defenses and cap autonomy; enforce guardrails in **code**, not just the prompt.

# Flash Cards

Q: What is an agent's "blast radius"?
A: The scope of damage a mistaken (or manipulated) action can cause; it grows with the agent's autonomy and the power of its tools, and guardrails exist to shrink it.

Q: What are the three layers where guardrails belong?
A: Input (validate and scope what comes in), output (check what's produced before use), and action (constrain what the agent can do) — with action guardrails the most important.

Q: What is the single most effective guardrail for high-impact or irreversible actions?
A: Human-in-the-loop — the agent proposes the action and a person must approve it before it executes, trading a little autonomy for a large gain in safety.

Q: Why is 'least privilege' central to agent safety?
A: An agent can't misuse a capability it was never granted, so scoping every tool and credential to the minimum needed keeps the worst-case outcome of any mistake survivable.

Q: What does 'defense in depth' mean for agents?
A: Layering multiple independent guardrails so that if one fails, another still prevents harm — no single control is trusted to be perfect.

Q: Why isn't putting safety rules in the prompt enough?
A: A prompt instruction is not enforcement — the model can be wrong or manipulated; real guardrails validate inputs/outputs and constrain actions in code that the model can't override.

# Exercises

### Easy
List three actions an agent might take that should require human approval, and three that are safe to
automate. Explain the difference.

### Medium
Take an agent tool with side effects (send email, update a record) and write its guardrails: input
validation, least-privilege scope, and when it requires confirmation. Include what gets logged.

### Challenging
Design defense-in-depth for an agent that can spend money. Specify guardrails at the input, action, and
output layers, an approval threshold, a sandbox/dry-run step, autonomy caps, and an audit trail. Then
walk through how each layer responds to an attempt to make a large unauthorized payment.

# Further Reading

- Anthropic — *Building effective agents* (guardrails): <https://www.anthropic.com/engineering/building-effective-agents>
- Anthropic — *Reducing prompt injection & agent safety*: <https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview>
- OWASP — *Top 10 for LLM Applications*: <https://owasp.org/www-project-top-10-for-large-language-model-applications/>
- NIST — *AI Risk Management Framework*: <https://www.nist.gov/itl/ai-risk-management-framework>
