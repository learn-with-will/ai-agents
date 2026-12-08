---
slug: examples-in-prompts
title: "Examples in prompts"
topic: agent-prompts
kind: task
summary: "Add a few short, varied examples to the order assistant's prompt that show how to decide: call a tool, ask a question, or hand over to staff."
goal: "Add three to five varied examples in example tags to an agent's system prompt, and avoid examples that teach facts or patterns you didn't intend."
requires: [system-prompts]
aliases: [few-shot-in-agents]
tags: [few-shot, examples, prompting, system-prompt]
related: [system-prompts, tool-use, tool-descriptions]
---
## Why you need it

> **Key idea:** rules say what to do; examples **show** it.

The system prompt from lesson 3.1 lists the order assistant's rules. Rules leave gaps, though.
"If the request is unclear, ask one short question": is "something sweet with my coffee" unclear?
How short is short? What does a good hand-over to the staff sound like?

A new barista learns most of this by watching a colleague handle a few real customers. You can do
the same for Claude: add a handful of short examples to the prompt, each showing a request, what
the assistant does, and the reply. Anthropic's prompting guide calls examples "one of the most
reliable ways to steer Claude's output format, tone, and structure".

> **Few-shot example:** a sample request with the response you want, placed in the prompt to show
> the model what to do. A prompt with a few of them is a few-shot prompt.

## What makes a good example

> **Key idea:** examples must be **relevant**, **varied** and clearly **marked**.

The guide asks for three things:

| Quality | For the order assistant |
|---|---|
| Relevant | real café requests, not generic chat |
| Varied | a plain order, a vague one, an allergen question, an item that doesn't exist |
| Marked | each inside `<example>` tags, all inside `<examples>` |

The tags matter because the examples sit next to the rules. Without them, Claude can't tell where
the instructions end and the sample conversations begin. The guide suggests three to five examples
for best results.

For an agent, the most useful examples show **decisions**, not just wording: when to call a tool,
when to ask, when to say no. Here are the café's four:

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

Each example has three lines. **Customer** is the request. **Steps** is the decision, written in
plain words: which tools to call, in what order, or that none applies. **Reply** shows the length
and tone the rules asked for. The four cover the four branches of the job: order, ask, hand over,
offer something else.

The steps are written as text, not as real `tool_use` blocks. They show the *pattern*; when the
assistant actually needs stock, it still calls `check_stock` through the API (chapter 4).

## Examples that teach the wrong thing

> **Key idea:** Claude copies **everything** in an example, including what you didn't mean.

Examples are powerful because the model generalizes from them. It generalizes from the accidents
too. The guide's warning: make them "vary enough that Claude doesn't pick up unintended patterns".
Three ways the café's examples could go wrong:

- **Facts that change.** "Three teas … €6.60" is right for today's menu. If the price of tea
  changes, the example still says €6.60, and a model can repeat a number it has seen instead of
  reading the order result. Keep prices out of examples where you can, or update them with the
  menu. The rule "never answer prices from memory" in part 1 helps here.
- **One answer for everything.** If every example ended with "Would you like a croissant?", the
  assistant might push croissants at every customer.
- **Only easy cases.** Four plain orders would teach nothing about the vague request or the
  allergen question: the cases where the agent most needs guidance.

> **You might think:** "More examples are always better."
>
> **Actually:** the guide recommends three to five. Each one adds length to every request, and a
> long list of similar examples makes accidental patterns more likely, not less. Choose examples
> that each teach something the others don't.

## Try it

You need the API access from lesson 2.1 and both parts of `cafe/prompts.py`. Send the same vague
request with and without the examples:

```python
# try_examples.py
import anthropic
from cafe.prompts import SYSTEM_PROMPT, SYSTEM_PROMPT_WITH_EXAMPLES

client = anthropic.Anthropic()
for prompt in (SYSTEM_PROMPT, SYSTEM_PROMPT_WITH_EXAMPLES):
    reply = client.messages.create(
        model="claude-opus-5-5", max_tokens=16000, system=prompt,
        messages=[{"role": "user", "content": "Something to eat with my latte?"}],
    )
    print("".join(b.text for b in reply.content if b.type == "text"), "\n---")
```

Compare the two replies. Does the second one ask a question, as the "something sweet" example
does? Is it as short as the examples? Then try requests the examples don't cover, such as "Can I pay by
card?" or "Is the café open on Sunday?". Does the assistant still say what it can't do, instead of
guessing?

There are no tools in this request yet, so the replies can't come from real menu data. In
chapter 4 the same prompt goes out together with the tools.

## Common mistakes

- **Examples without tags.** Mixed into the rules, sample conversations read like instructions,
  or instructions like samples.
- **Examples that all look alike.** Similar requests with similar replies teach a pattern you never
  meant, such as recommending the same item every time.
- **Facts inside examples.** Prices, stock and opening hours in examples go stale and can be
  repeated as if they were current.
- **Using examples instead of rules.** Examples show the shape of a decision; the rule ("never
  guess allergens", with its reason) still needs to be written out.

## Recap

- A few-shot example is a sample request and the response you want, placed in the prompt.
- Good examples are relevant, varied and marked with `<example>` tags; three to five is the guide's
  suggestion.
- For agents, show decisions: which tool, when to ask, when to hand over.
- Claude copies accidental patterns and stale facts from examples too, so vary them and keep
  changing facts out.

**You now know how to steer an agent's decisions with examples.** Next, lesson 4.1 gives the
assistant its first real tool and runs one tool call from start to finish.
