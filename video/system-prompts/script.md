---
lesson: system-prompts
number: "3.1"
title: "System prompts"
style: paper
topic: "System prompt"
question: "How do you brief an AI agent?"
motif: "red clipboard"
next: { number: "3.2", title: "Examples in prompts" }
url: https://learn-with-will.github.io/ai-agents/lesson/system-prompts
---

# Script: System prompts

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop. The red clipboard is the motif: it is the briefing, and it
fills up one line at a time.

---

## Scene 1: The question
*Source: Why you need it; goal*

**Headline:** How do you brief ==an AI agent?==

**Say:** How do you brief an AI agent? You write it a system prompt.

**Show:** [paper] The question. On the right the red clipboard.

## Scene 2: The first day
*Source: Why you need it*

**Headline:** Your first day ==at the café==

**Say:** When someone new starts at the café, they get a short briefing: who the customers are, what they may promise, and whom to ask.

**Show:** [café street set] The café; a new colleague; the red clipboard arrives, then three slips on their words.

## Scene 3: The model has to guess
*Source: Why you need it*

**Headline:** It knows cafés, ==not this one==

**Say:** Without that, even a clever person has to guess. A model is in the same position, because it knows a lot about cafés in general and nothing about this one.

**Show:** [paper] The model; a globe and a cup `cafés in general` with a green tick; the `Corner Café` menu with a red cross.

## Scene 4: Write it down
*Source: Why you need it (System prompt)*

**Headline:** Instructions ==with every request==

**Say:** So you write the briefing down. A system prompt is a set of instructions that goes along with every request, apart from the conversation itself.

**Show:** [night] Laptop left, model right; the red clipboard travels above, chat bubbles travel below; strip `with every request`.

## Scene 5: The role
*Source: The parts of an agent's prompt (Role)*

**Headline:** First, ==the role==

**Say:** It starts with the role. Ours is the order assistant for Corner Café, and it chats with customers who want drinks and pastries to pick up.

**Show:** [paper] Name badge `order assistant, Corner Café` on the model; a phone; a cup and a croissant bag.

## Scene 6: The goal
*Source: The parts of an agent's prompt (Goal)*

**Headline:** Then ==the goal==

**Say:** Then comes the goal, which is to take correct orders. Prices and stock change during the day, so it should never answer those from memory.

**Show:** [wood] The order ticket with a green tick; a price tag that changes; a scone that runs out; red strip `never from memory`.

## Scene 7: Rules for the tools
*Source: The parts of an agent's prompt (Tool rules)*

**Headline:** When to use ==each tool==

**Say:** That leads to rules for the tools: read the menu before you name a price, and check the stock before you promise an item.

**Show:** [blueprint] Two rows: menu → price tag, stock → promise bubble, with arrows.

## Scene 8: When it isn't sure
*Source: The parts of an agent's prompt (Asking)*

**Headline:** Not sure? ==Ask one question==

**Say:** The prompt also covers what to do when a request is unclear. If the customer doesn't say which item or how many, it asks one short question.

**Show:** [paper] Customer bubble `Some pastries, please.`; the model's bubble `Which ones, and how many?`; strip `one short question`.

## Scene 9: Limits
*Source: The parts of an agent's prompt (Limits)*

**Headline:** What it ==must leave to people==

**Say:** And it needs limits. It can't see ingredients, so it sends allergy questions to the staff, and refunds as well.

**Show:** [wood] Two tickets, `allergens?` and `refund?`, threaded to a member of staff.

## Scene 10: The whole briefing
*Source: The parts of an agent's prompt (Style, table)*

**Headline:** The last line ==sets the style==

**Say:** The last line sets the style, which here means short and friendly replies.

**Show:** [paper] The red clipboard large, with role, goal, tools, asking and limits ticked; `style` arrives last.

## Scene 11: The colleague test
*Source: Clear instructions*

**Headline:** Show it ==to a colleague==

**Say:** To see whether it's clear enough, show it to a colleague who doesn't know the task. If they'd be confused, the model will be too.

**Show:** [map] The red clipboard goes to a person with a question mark; a thread on to the model with the same question mark.

## Scene 12: A rule you can check
*Source: Clear instructions*

**Headline:** Write rules ==you can check==

**Say:** Telling it to be helpful with orders is too vague. Placing an order once the customer has clearly asked for items and quantities is something you can check.

**Show:** [half dark, half paper] Left `Be helpful with orders`, struck through; right the precise rule with a green tick.

## Scene 13: Say why
*Source: Clear instructions*

**Headline:** Give it ==the reason==

**Say:** Give your reasons too. When the model knows a wrong allergy answer could make someone ill, it can take the same care with milk, which the rule never mentions.

**Show:** [night] Card `nuts` with the reason under it; the thread runs from the reason to a new card `milk`.

## Scene 14: Capitals
*Source: Clear instructions (You might think)*

**Headline:** Shouting ==can backfire==

**Say:** You might think capital letters make a rule stick. They can backfire, because some newer models may overdo a rule that's written that forcefully.

**Show:** [paper] `NEVER!` in huge capitals; the model behind a row of barriers; slip `calm wording`.

## Scene 15: Test the limits
*Source: Try it*

**Headline:** Test it ==with real questions==

**Say:** Once it's written, test it. We asked a model whether the scones have nuts, then whether we could get ten percent off, and both limits held.

**Show:** [wood] Two question bubbles, each with a green tick; strip `both limits held`.

## Scene 16: Talked into it
*Source: Limits need more than a prompt*

**Headline:** A prompt ==only guides==

**Say:** But a prompt only guides the model, and a determined customer can still try to talk it into a discount.

**Show:** [paper] The red clipboard between a customer and the model; three pushing bubbles arrive one by one.

## Scene 17: No tool for it
*Source: Limits need more than a prompt; Common mistakes*

**Headline:** No refund tool, ==no refunds==

**Say:** That's why the café's code has no refund tool at all. If something is too risky, don't hand the agent a tool for it.

**Show:** [blueprint] Three tool cards from the laptop; a fourth place `refund` is only a dashed outline; strip `not in the code`.

## Scene 18: The answer
*Source: Recap; The parts of an agent's prompt*

**Headline:** Brief it ==like new staff==

**Say:** So how do you brief an AI agent? Tell it whom it serves, what a good job looks like, when to ask and what it must never do, with reasons.

**Show:** [paper] The red clipboard beside the model; four slips arrive on their words, strip `with reasons`.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==examples in prompts==

**Say:** Next, lesson 3.2 adds examples that show the assistant how to decide.

**Show:** [night] End card, with the red clipboard.
