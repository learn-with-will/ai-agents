---
slug: multi-agent-systems
title: "Multi-agent systems"
topic: multi-agent
kind: concept
summary: "Several agents, each with its own context: when splitting the work helps, what it costs in tokens, and when one agent is the better choice."
goal: "Explain what a multi-agent system is, name the jobs where it helps and the ones where it doesn't, and weigh its token cost with Anthropic's own figures."
requires: [orchestrator-workers, context-window]
aliases: [why-multi-agent]
tags: [multi-agent, subagents, architecture, cost]
related: [subagents, agent-communication, agents-that-trip-over-each-other, orchestrator-workers]
---
## Why you need it

> **Key idea:** one agent has **one** context window; some jobs need more room than that.

The café now gets catering requests: "lunch for 40 on Friday, 10 vegan, under €400". Answering
well means reading the menu, checking stock for every item, looking up recipes and allergens in the
café's documents, working out quantities and prices, and drafting a supplier order for what's
missing. One agent can do all of that, but every tool result piles up in the same conversation
(chapter 8). By the end, the details that matter are buried under pages of stock lists.

A **multi-agent system** splits the job between several agents, each with its own conversation.
This lesson explains when that is worth it, and when it only multiplies the bill.

## Several agents

> **Key idea:** a multi-agent system is agents **handing** work to other agents.

> **Multi-agent system:** several agents (each a model with tools in a loop) working on one job,
> usually a **lead agent** that splits the work and **subagents** that each do a part.

The most common shape is the one from lesson 13.4, orchestrator and workers, with agents as the
workers. Anthropic's Research feature, described in its engineering post *How we built our
multi-agent research system* (June 2025), works that way: "a lead agent coordinates the process
while delegating to specialized subagents that operate in parallel."

What changes compared with one agent is the **context**. Each subagent starts with a fresh
conversation that holds only its task, does its own tool calls, and returns a short result. The lead
agent never sees the subagent's tool results, only its summary.

## What it buys

> **Key idea:** separate contexts let more work happen **without** crowding one window.

The post names two benefits. The first is **compression**: "Subagents facilitate compression by
operating in parallel with their own context windows, exploring different aspects of the question
simultaneously before condensing the most important tokens for the lead research agent."

The second is **separation of concerns**: each subagent has "distinct tools, prompts, and
exploration trajectories", so one subagent's dead end doesn't steer the others.

For the café, that could mean one subagent for the menu and stock, one for the café's documents
(recipes, allergens) and one for supplier prices. The lead agent gets three short reports instead
of dozens of raw tool results.

On its own research evaluation, Anthropic reports that a multi-agent system (Claude Opus 4 leading,
Claude Sonnet 4 subagents) "outperformed single-agent Claude Opus 4 by 90.2%". That figure is for
research questions that split into many independent directions, measured on their internal test,
with 2025 models. It's evidence that the approach can help, not a promise for your job.

## What it costs

> **Key idea:** more agents means many more **tokens**.

The same post is just as clear about the price: "agents typically use about 4× more tokens than chat
interactions, and multi-agent systems use about 15× more tokens than chats." Every subagent has its
own system prompt, its own tool definitions and its own growing conversation, and the lead agent
pays again to read their reports.

| Setup | Tokens, per Anthropic's data |
|---|---|
| A chat | the baseline |
| One agent | about 4 times a chat |
| A multi-agent system | about 15 times a chat |

So the post's conclusion is economic: "multi-agent systems require tasks where the value of the task
is high enough to pay for the increased performance." A catering order worth hundreds of euros may
qualify; a single latte order never does.

> **You might think:** "More agents means better results."
>
> **Actually:** more agents means more tokens and more coordination. Anthropic's post found it pays
> off for broad research with independent parts, and says other domains "are not a good fit for
> multi-agent systems today".

## When one agent is better

> **Key idea:** if the parts **depend** on each other, keep them in one agent.

The post is specific about where multi-agent systems struggle: "some domains that require all
agents to share the same context or involve many dependencies between agents are not a good fit".
It gives coding as an example, which "involve[s] fewer truly parallelizable tasks than research",
and adds that "LLM agents are not yet great at coordinating and delegating to other agents in real
time."

Apply that to the café:

| Job | One agent or several? |
|---|---|
| Taking one customer's order | one: every step depends on the last |
| Catering for 40, many lookups | several can help: lookups are independent |
| Nightly sales report | neither: plain code (lesson 1.3) |

A useful test is to write the subtasks down. If you can describe each one so that a helper could do
it without asking about the others, splitting may help. If each step needs the previous step's
result, it doesn't.

## Common mistakes

- **Starting with several agents.** Build one agent first, measure where it struggles, then split
  only the part that benefits.
- **Ignoring the token bill.** Anthropic's figure of about 15 times a chat is a warning; set limits
  per subagent and measure cost per task (chapter 19).
- **Splitting tightly linked steps.** Steps that each need the last one's result belong in one
  agent, or in a workflow.
- **Treating published numbers as yours.** The 90.2% gain is from one company's research test with
  specific models; measure on your own tasks (chapter 17).

## Recap

- A multi-agent system has a lead agent that splits the work and subagents that each do a part in
  their own context.
- Separate contexts compress the work: the lead reads short reports, not every tool result.
- Anthropic's data: agents use about 4 times the tokens of a chat, multi-agent systems about 15
  times.
- They suit valuable jobs with independent parts, like broad research; not jobs where every step
  depends on the last.
- Build one agent first and split only where it clearly helps.

**You now know when several agents beat one.** Next, lesson 14.2 builds the café's first subagent:
a helper the lead agent can hand a lookup to.
