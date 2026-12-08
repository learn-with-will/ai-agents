---
slug: defense-in-depth
title: "Defense in depth"
topic: guardrails
kind: concept
summary: "A check at every layer of an agent (input, tools and permissions, output, monitoring), what each one stops at the café, and the OWASP risks behind them."
goal: "Name the four layers where an agent can be checked, place the café's existing safeguards in them, and find the layer that is missing for a new risk."
requires: [injection-defenses, loop-limits, output-validation]
tags: [security, guardrails, owasp, architecture]
related: [injection-defenses, least-privilege, sandboxes, human-approval]
---
## Why you need it

> **Key idea:** every safeguard **fails** sometimes, so no single one should be all that stands between a mistake and the customer.

By now the café's agents have many safeguards: step limits, strict tools, validated orders, a review
screen, a link check. They were added one lesson at a time, each for one problem. This lesson steps
back and arranges them by **where** they act, which shows what's covered twice and what isn't covered
at all.

The idea comes from security engineering: **defense in depth** means several independent layers, so a
problem that slips past one meets the next. Anthropic's injection guide ends with the same advice under
"Chain safeguards": "Combine strategies for robust protection."

## Four layers

> **Key idea:** check what comes **in**, what the agent **can do**, what goes **out**, and what **happened**.

```flow
@steps
msg: Customer message @primary
input: Input checks | before the agent
agent: Agent + tools | permissions, limits @blue
output: Output checks | before anyone sees it @amber
reply: Reply or action @green
log: Monitoring | every step recorded
msg -> input
= Screen what arrives: a message, a document, a tool result.
input -> agent
= The agent can only use the tools and permissions it was given.
agent -> output
= Code checks the answer or the action before it takes effect.
output -> reply
= Only what passed every layer reaches the customer or the till.
agent -> log
= Everything is recorded, so problems are found after the fact.
```

| Layer | Its question |
|---|---|
| Input | is this content trying to steer the agent? |
| Tools and permissions | what is the worst this agent could do? |
| Output | is this answer or action acceptable? |
| Monitoring | what actually happened, and what went wrong? |

## Input

> **Key idea:** input checks **lower** the odds that something harmful gets in.

At the café: the review screen with Claude Haiku 5.5 (lesson 15.3) and the untrusted-content wrapper.
For users who attack directly, Anthropic's guide adds "harmlessness screens" on user input, "input
validation" against known injection patterns, and responding to "repeat offenders" by throttling or
blocking them.

Input checks are never complete: an attacker can rephrase, and a screen is a model that can be wrong.
They reduce how often the deeper layers are tested.

## Tools and permissions

> **Key idea:** permissions decide the **worst case**, whatever the model believes.

This is the layer that matters most when the others fail. At the café it holds strict schemas (4.2), a
read-only review agent (15.3), step, time and token limits (5.3) and, next, quantity caps and separate
tools per agent (16.2), sandboxes for code (16.3) and approvals for risky actions (16.4).

Anthropic's Managed Agents documentation states why this layer can't be skipped: "Model behavior is
not a security control." A model that is fooled still can't use a tool it doesn't have.

## Output

> **Key idea:** code **checks** what the model produced before it counts.

At the café: validated orders checked against the menu and stock (7.2), totals computed by code
instead of the model (14.5), and replies blocked when they contain links to unknown sites (15.3). These
checks don't ask whether the model meant well; they only ask whether the result is acceptable.

## Monitoring

> **Key idea:** monitoring finds what the other layers **missed**.

Anthropic's guide: "Regularly analyze outputs for signs of successful injection. Use this monitoring to
iteratively refine your prompts, validation, and filtering strategies." At the café that means logging
every tool call and reply, reviewing samples, and alerting on oddities such as refused orders or
blocked links. Chapter 18 builds it with traces.

## The risks behind the layers

> **Key idea:** published risk lists show which layers you're **missing**.

OWASP's *Top 10 for LLM Applications 2026* and *Top 10 for Agentic Applications 2026* are good
checklists. A few entries and the café's layers that answer them:

| Risk (OWASP 2026) | Café layers |
|---|---|
| LLM01 Prompt Injection | input screen, few tools, output check |
| LLM03 Excessive Agency | scoped tools, approvals (16.2, 16.4) |
| LLM06 Unbounded Consumption | step, time and token limits (5.3) |
| LLM10 Improper Output Handling | validation, link check (7.2, 15.3) |
| ASI02 Tool Misuse and Exploitation | strict tools, caps, approvals |

Read down the right column: every risk is met by at least two layers. A risk with only one would be the
place to add a layer.

> **You might think:** "We screen every input, so the other layers are overkill."
>
> **Actually:** each layer assumes the one before it can fail. The permission layer exists for the day
> an injection gets past the screen.

## Common mistakes

- **Putting every safeguard in one layer.** Many input filters and no permission limits means one
  missed filter is a full breach.
- **Counting prompt rules as a layer of their own.** "Never give discounts" in a prompt helps, but only
  code and permissions enforce it.
- **No monitoring.** Without logs, failures in the other layers stay invisible until a customer
  complains.
- **Never reviewing the layers.** New tools change the worst case; re-check permissions whenever a tool
  is added.

## Recap

- Defense in depth stacks independent checks so one failure isn't a breach.
- Four layers: input, tools and permissions, output, monitoring.
- Input checks lower the odds; permissions limit the worst case; output checks catch bad results;
  monitoring finds what slipped through.
- "Model behavior is not a security control": enforce limits in code and permissions.
- Use OWASP's 2026 lists to find risks covered by fewer than two layers.

**You now know how the café's safeguards fit together.** Next, lesson 16.2 tightens the most important
layer: what each tool is allowed to do.
