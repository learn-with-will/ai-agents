---
slug: the-react-pattern
title: "ReAct"
topic: planning-and-reasoning
kind: concept
summary: "ReAct (reason, act, observe) is the research idea behind agent loops; today tool use with thinking between calls does the same job natively."
goal: "Explain the ReAct pattern and what its paper found, and map its thoughts, actions and observations onto Claude's thinking, tool_use and tool_result."
requires: [the-agent-loop, models-and-effort, planning]
tags: [react, reasoning, research, thinking, tool-use]
related: [planning, self-correction, the-agent-loop, models-and-effort]
---
## Why you need it

> **Key idea:** today's agent loop has a **history**, and knowing it helps you read older advice.

Search for "how to build an agent" and you'll meet ReAct within minutes: prompts full of `Thought:`,
`Action:` and `Observation:` lines, and code that cuts the model's text apart with regular
expressions. Some of that advice is from before models had built-in tool use. The idea behind it
is still the idea behind every agent in this course. The way it's done has changed.

This lesson explains what ReAct is, what its paper actually showed, and how the same three parts
appear in the café's loop today, so you can tell which old advice still applies.

## The paper

> **Key idea:** ReAct **interleaves** reasoning and acting instead of doing only one.

ReAct comes from *ReAct: Synergizing Reasoning and Acting in Language Models* by Shunyu Yao and
colleagues (2022). Before it, models were prompted either to reason step by step (chain of thought)
or to produce actions in an environment, and the two "have primarily been studied as separate
topics." The paper's proposal is to do both, alternately, in one trace: the model writes a thought,
takes an action, reads what happened, and thinks again.

A thought, in the paper's words, "does not affect the external environment, thus leading to no
observation feedback. Instead, a thought ... aims to compose useful information by reasoning over the
current context". Reasoning helps the model "induce, track, and update action plans as well as handle
exceptions", and actions let it "gather additional information" from outside.

The paper tested this on question answering and fact checking (with a simple Wikipedia API as the
tool) and on two interactive tasks. On the interactive ones, ALFWorld and WebShop, it reports that
ReAct "outperforms imitation and reinforcement learning methods by an absolute success rate of 34%
and 10% respectively, while being prompted with only one or two in-context examples." Those are the
paper's numbers for the models of 2022; don't expect the same gaps today.

## Thought, act, observe

> **Key idea:** every ReAct step has three **parts**, and only one of them touches the world.

In the paper's style, one step of the café's order might look like this. It's an illustration
written for this lesson, not output from a run:

```text
Thought 1: The customer wants two lattes and a scone. I should check stock first.
Act 1: check_stock[scone]
Obs 1: 0 scone left.
Thought 2: Scones are sold out. Order the lattes and offer something else.
Act 2: place_order[latte, 2]
Obs 2: Order 1: 2 latte, total 7.0.
```

The model wrote the thoughts and the act lines. The program read each act line, ran the tool, and
pasted the observation back into the prompt. That last part is where the original approach was
fragile: the program had to find `Act 2:` in free text, parse it, and hope the model never wrote it
slightly differently.

## The same parts today

> **Key idea:** tool use made actions and observations **structured**; thinking moved the thoughts.

With the Messages API, each part of ReAct has a proper place:

| ReAct part | Where it lives today |
|---|---|
| Thought | thinking blocks (and any text) |
| Act | a `tool_use` block |
| Observation | a `tool_result` block |

Actions arrive as `tool_use` blocks with a name and JSON input, so nothing is parsed out of prose
(chapter 4). Observations go back as `tool_result` blocks tied to their call by ID (lesson 5.1). And
the thoughts? Anthropic's thinking documentation says: "If Claude uses tools, thinking can also
appear between tool calls." That is ReAct's interleaving, built into the model: reason, call a tool,
read the result, reason again.

Two details from lesson 2.4 matter here. On Claude Opus 5.5 thinking is always on, and how much the
model thinks follows the `effort` setting. And by default the thinking text comes back empty
(`display` is `"omitted"`); you pass the blocks back unchanged, and ask for `"summarized"` only if
you want to read a summary of the reasoning.

> **You might think:** "To get an agent to reason, I must prompt it to write `Thought:` lines."
>
> **Actually:** with native tool use, the reasoning happens in thinking blocks between tool calls,
> and actions come back as structured `tool_use` blocks. Asking for written-out thoughts in the reply
> mostly adds tokens, and those thoughts may end up in front of the customer.

## What still applies

> **Key idea:** the **lessons** of ReAct outlived its prompt format.

Three ideas from the paper are worth keeping:

- **Observe before deciding.** The paper's agents did better when each action's result shaped the
  next thought. In your loop, that means tool results must be informative (lesson 6.2), because they
  are what the next decision is made from.
- **Reasoning helps track plans.** The paper credits thoughts with tracking progress and adjusting
  plans. The café makes that explicit with a plan tool (lesson 12.1), so the plan doesn't live only in
  hidden thinking.
- **Actions ground the answer.** On its question-answering tasks, the paper says ReAct "overcomes issues
  of hallucination and error propagation prevalent in chain-of-thought reasoning by interacting with a
  simple Wikipedia API". The same reason makes the café's assistant look up prices instead of
  remembering them.

## Common mistakes

- **Parsing actions out of free text.** With native tool use, read `tool_use` blocks; don't search
  the reply for "Action:".
- **Asking the model to print its reasoning for customers.** Reasoning belongs in thinking blocks;
  the reply is for the customer.
- **Quoting 2022 results as today's.** The 34% and 10% gains compare 2022 methods on two benchmarks.
  Measure your own agent (chapter 17).
- **Dropping thinking blocks between tool calls.** Pass the assistant's whole reply back, thinking
  included, or the model loses the reasoning that led to the call.

## Recap

- ReAct (Yao et al., 2022) interleaves thoughts, actions and observations in one trace.
- A thought changes nothing outside; it reasons over the context to decide the next action.
- The paper reported large gains on two interactive benchmarks with one or two examples.
- Today: thoughts are thinking blocks, actions are `tool_use` blocks, observations are `tool_result`
  blocks.
- Keep the lessons (observe, track the plan, ground answers in tools), not the old text format.

**You now know where the agent loop's reason-act-observe rhythm comes from.** Next, lesson 12.4 makes
the agent check its own work with something more reliable than its own opinion.
