---
slug: the-react-pattern
title: "ReAct"
topic: planning-and-reasoning
kind: concept
summary: "ReAct (reason, act, observe) is the research idea behind agent loops. See what the paper showed and where its three parts live today."
goal: "Explain the ReAct pattern and what its paper found, and match thoughts, actions and observations to the parts of a modern agent loop."
requires: [the-agent-loop, model-choice, planning]
youtube: P7jDpA4R6VI
youtubeLength: "2:45"
tags: [react, reasoning, research, tool-use]
related: [planning, self-correction, the-agent-loop, model-choice]
---
## Why you need it

If you search for how to build an agent, you soon meet ReAct: prompts full of lines that start with `Thought:`, `Action:` and
`Observation:`, and code that cuts the model's text apart to find the action. Much of that dates from before models could call tools. The
idea behind it is still in every agent in this course.

Knowing where it came from helps you decide which old advice still applies.

## The paper

> **ReAct:** a way of prompting a model to alternate between reasoning and acting, and to read the result of each action before the next
> thought.

The name comes from [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629), published in 2022 by
Shunyu Yao and others. Until then, researchers had mostly studied two things separately: models that reason step by step, and models that
choose actions. The paper combined them.

The authors tried it on question answering with a simple Wikipedia search, and on two interactive tasks, a text game and a shopping site.
They report that looking things up reduced made-up facts, compared with reasoning alone. On the interactive tasks, ReAct did better than the
methods they compared it with. Those results belong to the models of 2022, so don't expect the same numbers today.

## One step

In the paper's style, the start of a café order could look like this. We wrote it as an illustration:

```text
Thought 1: The customer wants two lattes and a scone. I should check stock first.
Act 1: check_stock[scone]
Obs 1: 0 scone left.
Thought 2: Scones are sold out. Order the lattes and offer something else.
Act 2: place_order[latte, 2]
Obs 2: Order 1: 2 latte, total 7.0.
```

The model wrote the thoughts and the actions. The program read each action, ran the tool and pasted the result back into the prompt. This was
fragile, because the program had to find the action in free text. If the model wrote it slightly differently, the program couldn't run it.

## The same parts today

Each part now has a proper place in the request and the reply:

| ReAct | Today |
|---|---|
| Thought | the model's reasoning |
| Action | a tool call |
| Observation | a tool result |

Actions arrive as data, with a name and inputs, so there is no text to cut apart. Many current models also reason before and between tool
calls by themselves. Gemini, OpenAI and Claude keep that reasoning in items of its own. You may get to see a summary of it, and you send it
back unchanged (lesson 2.3).

> **You might think:** "To make an agent reason, I have to ask it for `Thought:` lines."
>
> **Actually:** with a model that reasons on its own, those lines mostly cost tokens, and the customer may end up seeing them. Set the reasoning
> effort instead. With a small model that doesn't reason, asking for a short plan before it acts can still help.

## What still applies

- Observe before you decide. Each result should shape the next step, which is why useful tool results matter so much (lesson 6.2).
- Look facts up. The assistant reads prices from the menu for the same reason that the paper's agents searched Wikipedia.
- Keep track of the plan. The paper used thoughts for that. The café uses a plan tool, so that people can see it too (lesson 12.1).

## Try it

Read the log of any run from lesson 5.1 and mark each line as an action or an observation. The thoughts are missing, because the log doesn't
print them. With `qwen3:8b` you can read them. They are in the reply's reasoning item:

```python
# try_reasoning.py
from cafe.assistant import SYSTEM
from cafe.config import get_model
from cafe.tools import TOOLS

reply = get_model().reply(SYSTEM, ["Two lattes and a scone, please."], TOOLS)
for item in reply.raw:  # the provider's own items; this shape is OpenAI's, used by Ollama
    if item["type"] == "reasoning":
        print("thought:", *[part["text"] for part in item["summary"]])
    else:
        print("item:   ", item["type"])
print("calls:  ", [(c.name, c.args) for c in reply.tool_calls])
```

```text
thought: Okay, let's see. The user wants to order two lattes and a scone. First, I need to check if these items are on the menu. The available functions are get_menu, check_stock, and place_order. But wait, the user already mentio [...]

item:    function_call
calls:   [('get_menu', {})]
```

The thought is long, and it goes back and forth. The structured part at the end is short and clear, and that is the part your code reads: a function call to `get_menu`.

## Common mistakes

- Searching the reply for "Action:". Read the tool calls.
- Showing the model's reasoning to customers.
- Quoting results from 2022 as if they described today's models.
- Dropping the reasoning items between tool calls.

## Recap

- ReAct alternates reasoning, actions and observations.
- The 2022 paper showed that this helped the models of that time.
- Today, actions are tool calls, observations are tool results, and many models reason without being asked.
- The old text format is no longer needed. Observing first, looking facts up and tracking the plan still are.

Next, lesson 12.4 lets an agent check its own work.

Sources, checked 22 December 2026: reasoning between tool calls at
[Google](https://ai.google.dev/gemini-api/docs/thinking), [OpenAI](https://developers.openai.com/api/docs/guides/reasoning) and
[Anthropic](https://platform.claude.com/docs/en/build-with-claude/thinking).
