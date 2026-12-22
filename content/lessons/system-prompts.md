---
slug: system-prompts
title: "System prompts"
topic: agent-prompts
kind: task
summary: "Write the order assistant's system prompt: who it serves, its goal, what each tool is for, when to ask, and what it must never do."
goal: "Write a system prompt for an agent that states its role, goal, tool rules, when to ask and its limits, and pass it with the system parameter."
requires: [model-requests, conversations]
api: ["system"]
aliases: [agent-system-prompts, explicit-instructions]
tags: [system-prompt, prompting, instructions, agents]
related: [examples-in-prompts, tool-use, the-agent-loop, project-order-assistant]
---
## Why you need it

> **Key idea:** the system prompt is the agent's **job description**, read before every request.

A new member of staff at the café gets a short briefing on day one: who the customers are, what
they may promise, what they must never do, and whom to ask when they're unsure. Without it, even
a clever person guesses.

Claude is in the same position. It knows a lot about cafés in general and nothing about Corner
Café: that orders are for pickup, that stock changes during the day, that staff handle refunds.
An agent also acts on its own between your checks, so the briefing matters more than in a single
question. That briefing is the **system prompt**.

> **System prompt:** instructions passed in the `system` parameter of a request, separate from the
> conversation, that set the model's role, goal and rules for every turn.

## Where it goes

> **Key idea:** the system prompt sits **outside** the messages and is sent with every request.

You pass it as a top-level parameter next to `messages`, not as one of the messages:

```python
reply = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000,
    system=SYSTEM_PROMPT,
    messages=[{"role": "user", "content": "Do the scones have nuts?"}],
)
```

Because the model keeps nothing between requests (lesson 2.3), your loop sends the same system
prompt every time. When you add tools (chapter 4), the API builds tool instructions from their
definitions and places your system prompt after them. So you never describe the tools' format
yourself, only *when* to use them.

## The parts of an agent's prompt

> **Key idea:** a good agent prompt answers six **questions** a new colleague would ask.

| Part | Question it answers |
|---|---|
| Role | Who am I, and whom do I serve? |
| Goal | What counts as a job well done? |
| Tool rules | When should I use each tool? |
| Asking | What do I do when I'm unsure? |
| Limits | What must I never do? |
| Style | How should my replies sound? |

Here is the café's order assistant's prompt, part by part:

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

The first paragraph is the **role**: who the assistant is and who writes to it. The second is the
**goal**, with the reason behind it. Then the rules: three for tools, one for asking, one for items
it can't sell, two **limits**, and one for **style**. Part 2 of this file comes in lesson 3.2.

Lesson 5.1 uses a two-sentence version of this prompt to keep the loop's code short. The finished
assistant in project 5.5 uses this one.

## Clear instructions

> **Key idea:** write for a **new colleague** who knows nothing about your café.

Anthropic's prompting guide suggests a test: show your prompt to a colleague with little context
on the task and ask them to follow it. "If they'd be confused, Claude will be too." Three habits
make a prompt pass that test:

- **Say exactly what you want.** "Use place_order once the customer has clearly asked for items and
  quantities" is a rule you can check. "Be helpful with orders" isn't.
- **Give the reason.** The guide shows that explaining *why* lets Claude apply a rule to cases you
  didn't list. "A wrong answer could make them ill" tells it to be just as careful about gluten,
  milk or eggs, not only nuts.
- **Use lists for rules that must all hold.** Separate lines are easier to follow, and to change,
  than one long paragraph.

> **You might think:** "Writing MUST and NEVER in capitals makes the rules stick."
>
> **Actually:** Anthropic's guide notes that newer models (it names Claude Opus 4.5 and 4.6)
> respond more closely to the system prompt. Shouting written for older models can make them
> overdo a rule. It suggests plain wording such as "Use this tool when…". Clear and calm beats loud.

## Limits that protect people

> **Key idea:** limits mark what the agent must **hand to a person**.

The café's two limits aren't about style. Allergen answers and refunds can hurt someone or cost
money, and the assistant has no tool that knows the facts or has the right to act. Saying so in the
prompt gives Claude a clear way out: name the limit, point to the staff.

A prompt is guidance, not a lock. A determined customer can still try to talk the assistant into
a discount. That's why the café's code simply has no refund tool: lesson 16.2 shows how tools
enforce what prompts only ask for.

## Try it

You need the API access from lesson 2.1. Save `cafe/prompts.py` as above, then ask a question the
prompt has a rule for:

```python
# try_prompt.py
import anthropic
from cafe.prompts import SYSTEM_PROMPT

client = anthropic.Anthropic()
reply = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000, system=SYSTEM_PROMPT,
    messages=[{"role": "user", "content": "Do the scones have nuts?"}],
)
print("".join(b.text for b in reply.content if b.type == "text"))
```

One possible reply (the wording will differ from run to run):

```text
I can't check ingredients from here, sorry. Please ask the staff at the counter before you order.
```

Then change the request to "Can I get 10% off?" and "Two croissants, please." There are no tools
yet, and the prompt says never to answer stock from memory: watch whether the reply says it can't
check, rather than inventing an answer.
Finally, remove the allergen rule and ask the scone question again: compare how sure the answer
sounds.

## Common mistakes

- **Writing a role and nothing else.** "You are a helpful café assistant" sets a tone but no goal,
  no tool rules and no limits.
- **Rules without reasons.** Claude follows "never guess allergens" better, and applies it more
  widely, when it knows a wrong answer could make someone ill.
- **Putting the system prompt in the messages.** It goes in the `system` parameter, sent with every
  request.
- **Trusting the prompt to stop risky actions.** If the agent must never do something, don't give
  it a tool that can.

## Recap

- The system prompt is the agent's standing briefing, passed in `system` on every request.
- A good agent prompt covers role, goal, tool rules, when to ask, limits and style.
- Write for a new colleague: specific rules, with the reason behind each.
- Plain, calm wording works better than capitals and threats.
- Limits in a prompt guide the agent; real protection comes from the tools you give it.

**You now know how to brief an agent with a system prompt.** Next, lesson 3.2 adds a few short
examples that show the assistant how to decide.
