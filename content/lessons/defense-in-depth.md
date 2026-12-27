---
slug: defense-in-depth
title: "Defense in depth"
topic: guardrails
kind: concept
summary: "Put the café's safeguards in order: checks on input, tools and permissions, output and monitoring, and the known risks each of them answers."
goal: "Name four places where an agent can be checked, sort the café's safeguards into them, and find what is missing for a new risk."
requires: [injection-defenses, loop-limits, output-validation]
youtube: cE6vaLvMsU0
youtubeLength: "2:41"
tags: [security, guardrails, owasp, architecture]
related: [injection-defenses, least-privilege, sandboxes, human-approval]
---
## Why you need it

By now the café's agents have many safeguards: step limits, checked orders, a screen for reviews, a link check. Each was added for one problem. This lesson puts them in order, by where they act. Then you can see what is covered twice and what isn't covered at all.

> **Defense in depth:** several independent protections, so that a problem which gets past one meets the next.

The idea is older than AI. The US standards institute NIST uses the [same term](https://csrc.nist.gov/glossary/term/defense_in_depth) for computer security in general.

## Four places to check

```flow
@steps
msg: Customer message @primary
input: Input checks | before the agent
agent: Agent + tools | permissions, limits @blue
output: Output checks | before anyone sees it @amber
reply: Reply or action @green
log: Monitoring | every step recorded
msg -> input
= Look at what arrives: a message, a document, a tool result.
input -> agent
= The agent can use only the tools and permissions it was given.
agent -> output
= Code checks the answer or the action before it takes effect.
output -> reply
= Only what passed every check reaches the customer or the till.
agent -> log
= Everything is recorded, so problems can be found afterwards.
```

**Input.** Is somebody trying to steer the agent? At the café, a small model screens reviews, and outside text is labelled (lesson 15.3). Such checks reduce how often the other layers are needed. They will always miss something.

**Tools and permissions.** What is the worst this agent could do? Here you decide, whatever the model believes: which tools it has, how much it may order, how many steps it may take. A model that has been fooled still can't use a tool it doesn't have.

**Output.** Is this answer or action acceptable? Orders are compared with the menu and the stock, totals are calculated by code, and replies with unknown links are stopped. These checks don't ask what the model meant.

**Monitoring.** What really happened? Records of every step show what the other layers let through. Chapter 18 builds them.

## Which risks are covered

OWASP publishes lists of the most important risks for applications with language models and for agents. They make good checklists:

| Risk | The café's protection |
|---|---|
| Prompt injection | screen, few tools, reply check |
| Too much power for the agent | separate tools, limits, approval |
| Unlimited use | step, time and token limits |
| Output used without checking | validation, link check |
| Leaked private data | separate agents, reply check |

Each row should name at least two protections in different places. A row with only one shows where to add the next.

> **You might think:** "We screen every message, so the rest is overkill."
>
> **Actually:** the other layers are there for the day when the screen is wrong.

## Try it

Pick a new feature: the assistant should text customers when their order is ready. Go through the four places. What could arrive that shouldn't? What is the worst it could send, and to how many people? What would you check before a message goes out? What would you record?

## Common mistakes

- Putting all the effort into one place. Ten input filters don't help if the agent has a refund tool.
- Counting a rule in the prompt as a full layer. It guides the model and enforces nothing.
- Recording nothing. Then you hear about failures from customers.
- Forgetting to look again when a tool is added. Every new tool changes the worst case.

## Recap

- Defense in depth stacks independent checks, because each of them can fail.
- Check what comes in, what the agent may do, what goes out, and what happened.
- Permissions decide the worst case, so they matter most.
- Use OWASP's lists to find risks that only one protection covers.

Next, lesson 16.2 limits what each agent can do.

Sources, checked 22 December 2026: OWASP's [Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/) and [Top 10 for agentic applications](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/).
