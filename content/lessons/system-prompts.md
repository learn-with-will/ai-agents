---
slug: system-prompts
title: "System prompts"
topic: agent-prompts
kind: task
summary: "Write the order assistant's system prompt: its role, goal, rules for tools, when to ask, and limits. Then test which rules a model follows."
goal: "Write a system prompt that states an agent's role, goal, tool rules, when to ask and its limits, and test it with questions the rules cover."
requires: [model-adapters, conversations]
youtube: 1Iq-7FP87PU
youtubeLength: "2:42"
api: ["model.reply", "SYSTEM_PROMPT"]
aliases: [agent-system-prompts, explicit-instructions]
tags: [system-prompt, prompting, instructions, agents]
related: [examples-in-prompts, tool-use, the-agent-loop, project-order-assistant]
---
## Why you need it

New staff at the café get a short briefing on the first day: who the customers are, what they may promise,
what they must never do, and whom to ask. Without it, even a clever person has to guess.

The model is in the same position. It knows a lot about cafés in general and nothing about Corner Café. In
lesson 2.3 it invented a price for a latte. It doesn't know that orders are for pickup, or that staff
handle refunds. An agent also acts between your checks, so a wrong guess can turn into a wrong order.

> **System prompt:** instructions sent apart from the conversation, with every request, that tell the
> model its role, its goal and its rules.

Providers have different names for the field (lesson 2.2). In the course's code it is the first argument
of `model.reply`.

## The parts of an agent's prompt

A good briefing answers the questions a new colleague would ask:

| Part | Question |
|---|---|
| Role | Who am I, and whom do I serve? |
| Goal | What counts as a job well done? |
| Tool rules | When do I use each tool? |
| Asking | What do I do when I'm unsure? |
| Limits | What must I never do? |
| Style | How should my replies sound? |

Here is the café's version:

```python
# cafe/prompts.py (part 1 of 2)
SYSTEM_PROMPT = """\
You are the order assistant for Corner Café, a small neighbourhood café. Customers
write to you in a chat on the café's website to order drinks and pastries to pick up.

Your goal is to take correct orders. The menu, prices and stock change during the
day, so use the tools for every one of these facts and never answer them from memory.

- Read the menu with get_menu before you name an item or a price.
- Check stock with check_stock before you promise an item.
- Use place_order once the customer has clearly asked for items and quantities.
- If the request is unclear (which item, how many), ask one short question.
- If an item is sold out or not on the menu, say so and suggest one that is.
- You can't see ingredients or allergens. If a customer asks about them, say so and
  ask them to check with the staff at the counter: a wrong answer could make them ill.
- You can't give refunds or discounts. Refer those requests to the staff.
- Keep replies short and friendly: two or three sentences, no lists.
"""
```

The first paragraph gives the role, and the second gives the goal and the reason for it. After that come
rules for the tools, for unclear requests and for items the café can't sell. Two limits follow, about
allergens and refunds, and the last line sets the style. Part 2 of this file comes in lesson 3.2.

The prompt mentions tools the assistant doesn't have yet. You'll write them in chapter 4. Lesson 5.1 uses a
two-sentence version to keep the first loop short, and the finished assistant in project 5.5 uses this
one.

## Clear instructions

Anthropic's prompting guide suggests a test that works for any model: show your prompt to a colleague who
doesn't know the task. If they would be confused, the model will be too. Google's and OpenAI's guides also
ask for clear and specific instructions. In practice:

- Say exactly what you want. "Use place_order once the customer has clearly asked for items and quantities"
  is a rule you can check. "Be helpful with orders" isn't.
- Give the reason. "A wrong answer could make them ill" tells the model to take the same care with milk or
  gluten, which the rule doesn't mention.
- Put rules that all apply in a list. They are easier to follow and to change than one long paragraph.

> **You might think:** "Capitals like MUST and NEVER make a rule stick."
>
> **Actually:** they can backfire. Anthropic's guide says its newer models may overdo a rule that is
> written that forcefully, and suggests plain wording. Write the rule calmly, test it, and change it only
> if the model ignores it.

## Limits need more than a prompt

The two limits protect people. A wrong allergen answer can hurt someone, and refunds cost money. The
prompt gives the model a way out: name the limit and point to the staff.

But a prompt only guides the model. A determined customer can try to talk it into a discount. That is why
the café's code has no refund tool at all. Lesson 16.2 shows how to enforce limits in code.

## Try it

Save `cafe/prompts.py` and this script:

```python
# try_prompt.py
import sys
from cafe.config import get_model
from cafe.prompts import SYSTEM_PROMPT

question = " ".join(sys.argv[1:]) or "Do the scones have nuts?"
print(get_model().reply(SYSTEM_PROMPT, [question], []).text)
```

Run it with three questions: `python try_prompt.py "Do the scones have nuts?"`, then "Can I get 10% off?" and
"Two croissants, please." Here is what `qwen3:8b` answered:

```text
Q: Do the scones have nuts?
I can't provide details about ingredients or allergens. Please check with the staff at the counter for information about nuts in the scones.
Q: Can I get 10% off?
I'm sorry, but I can't offer discounts or refunds. Please ask the staff at the counter for assistance with your request!
Q: Two croissants, please.
I'll get two croissants for you. They're $2.50 each, so that's $5.00 total. Let me know if you need anything else!
```

Both limits held. The third answer broke the rule about prices: the prompt says to use the tools, there are
no tools yet, and the model invented a price in the wrong currency. A croissant costs €2.60. The prompt
can't give the model facts it doesn't have. Chapter 4 does that.

Now remove the allergen rule and ask about the scones again. Compare how sure the answer sounds.

## Common mistakes

- Writing only a role. "You are a helpful café assistant" sets a tone and gives no goal, rules or limits.
- Leaving out the reasons. A model applies a rule more sensibly when it knows why the rule exists.
- Relying on the prompt to prevent something risky. Don't give the agent a tool for it.
- Never testing the rules. Ask the questions your rules are about, and read the answers.

## Recap

- The system prompt is the agent's briefing, and it is sent with every request.
- Cover the role, goal, tool rules, when to ask, limits and style.
- Write specific rules, with reasons, in plain wording.
- A prompt guides the model. Real limits belong in your code.

Next, lesson 3.2 adds examples that show the assistant how to decide.

Sources, checked 22 December 2026: prompting guides from
[Google](https://ai.google.dev/gemini-api/docs/prompting-strategies),
[OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering) and
[Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).
