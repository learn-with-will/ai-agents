---
slug: examples-in-prompts
title: "Examples in prompts"
topic: agent-prompts
kind: task
summary: "Add a few short, varied examples to the order assistant's prompt that show how to decide: call a tool, ask a question, or hand over to staff."
goal: "Add a few varied, marked examples to an agent's system prompt, and avoid examples that teach facts or habits you didn't intend."
requires: [system-prompts]
youtube: Lrv3kudmHDg
youtubeLength: "2:44"
aliases: [few-shot-in-agents]
tags: [few-shot, examples, prompting, system-prompt]
related: [system-prompts, tool-use, tool-descriptions]
---
## Why you need it

Rules leave gaps. "If the request is unclear, ask one short question" sounds simple, but is "something
sweet with my coffee" unclear? How short is short? What does a polite "please ask the staff" sound like?

New staff learn this by watching a colleague serve a few customers. You can do the same for a model: put a
few short examples in the prompt, each with a request, what the assistant does and what it says.

> **Few-shot prompt:** a prompt that includes a few examples of the task with the answers you want.

The name comes from research on language models. GPT-3's authors used it in
[their 2020 paper](https://arxiv.org/abs/2005.14165) for giving a model a few demonstrations of a task in its
input. Google, OpenAI and Anthropic all recommend examples in their prompting guides.

## Good examples

For an agent, the most useful examples show decisions: when to call a tool, when to ask and when to say no.
Here are the café's four:

```python
# cafe/prompts.py (part 2 of 2)
EXAMPLES = """
<examples>
<example>
Customer: Three teas, please.
Steps: check_stock for tea, then place_order for 3 tea.
Reply: Three teas are ordered, €6.60 in total. See you soon!
</example>
<example>
Customer: Something sweet with my coffee?
Steps: get_menu, then ask which item and which coffee before ordering.
Reply: We have scones and croissants on the menu. Which would you like, and with which coffee?
</example>
<example>
Customer: Is the croissant nut-free?
Steps: no tool can answer this.
Reply: I can't check ingredients from here, sorry. Please ask the staff at the counter.
</example>
<example>
Customer: A mocha, please.
Steps: get_menu; there is no mocha, so suggest a drink that is on it.
Reply: We don't make mochas, sorry. Would a latte or a flat white do instead?
</example>
</examples>"""
SYSTEM_PROMPT_WITH_EXAMPLES = SYSTEM_PROMPT + EXAMPLES
```

Each one has the customer's message, the steps in plain words, and a reply with the length and tone the
rules ask for. Together they cover the branches of the job: order, ask, hand over to staff, and offer
something else.

The steps are only text. They show the pattern. When the assistant needs the stock, it still makes a real
tool call.

The `<example>` tags separate the examples from the rules. Without some marker, a model may read a sample
conversation as part of the instructions or as part of the real chat. Tags are one common way to do it, and
OpenAI's and Anthropic's guides both use them. Headings work too, as long as you are consistent.

## Examples that teach the wrong thing

A model picks up everything in an example, including things you didn't mean:

- Facts that change. "Three teas are ordered, €6.60" is right for today's menu. When the price of tea
  changes, the example still says €6.60, and the model may repeat it. Leave such facts out where you can,
  or update them together with the menu.
- One answer for everything. If every example ended with "Would you like a croissant?", the assistant might
  offer croissants to everyone.
- Only easy cases. Four plain orders would teach nothing about the vague request or the allergen question.

> **You might think:** "The more examples, the better."
>
> **Actually:** each one makes every request longer, and Google's guide warns that too many can make a model
> copy them too closely. Anthropic suggests three to five. Pick examples that each show something the others
> don't.

## Try it

Send the same vague request with and without the examples:

```python
# try_examples.py
import sys
from cafe.config import get_model
from cafe.prompts import SYSTEM_PROMPT, SYSTEM_PROMPT_WITH_EXAMPLES

question = " ".join(sys.argv[1:]) or "Something to eat with my latte?"
for prompt in (SYSTEM_PROMPT, SYSTEM_PROMPT_WITH_EXAMPLES):
    print(get_model().reply(prompt, [question], []).text, "\n---")
```

This is one run with `qwen3:8b`:

```text
I’ll check the menu for you! 🫧
What would you like to pair with your latte—a croissant, muffin, or something else? Let me know how many you’d like too!
---
I’ll get the menu for you. Which pastry or snack would you like with your latte?
---
```

The first reply offers a muffin, which the café doesn't sell. The second is shorter and asks one question,
like the example about something sweet. One run proves little, so repeat it a few times before you decide
that an example helped.

Then try requests the examples don't cover, such as "Can I pay by card?" See whether the assistant says it
doesn't know or makes something up.

## Common mistakes

- Examples without markers. The model can't tell where the rules end and a sample begins.
- Examples that all look alike. They teach a habit you never asked for.
- Prices, stock or opening hours in examples. They go out of date and get repeated.
- Examples instead of rules. An example shows one case. The rule and its reason cover the rest.

## Recap

- A few-shot prompt includes examples of the task with the answers you want.
- For an agent, show decisions: which tool, when to ask, when to hand over.
- Keep examples few, varied and clearly marked.
- Models also copy accidents and old facts, so read your examples for both.

Next, chapter 4 gives the assistant its first real tool.

Sources, checked 22 December 2026: prompting guides from
[Google](https://ai.google.dev/gemini-api/docs/prompting-strategies),
[OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering) and
[Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).
