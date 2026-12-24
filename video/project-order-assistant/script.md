---
lesson: project-order-assistant
number: "5.5"
title: "Project: the café's order assistant"
style: paper
topic: "The order assistant"
question: "Can your agent handle a real customer?"
motif: "red order pad"
next: { number: "6.1", title: "Tool descriptions" }
url: https://learn-with-will.github.io/ai-agents/lesson/project-order-assistant
---

# Script: Project: the café's order assistant

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the customer is you, the model a blue machine head, your code a laptop. The red order pad is the motif: what the
program really ordered. The chat lines come from the lesson's own run; the local model that made it is named only there.

---

## Scene 1: The question
*Source: goal; What you'll build*

**Headline:** Can your agent handle ==a real customer?==

**Say:** Can your agent handle a real customer? You'll build the order assistant and find out.

**Show:** [paper] The question. On the right the red order pad.

## Scene 2: You're the customer
*Source: What you'll build*

**Headline:** A chat, ==and you're the customer==

**Say:** It's a chat in your terminal, and you play the customer. It reads the menu, checks the stock and places your orders.

**Show:** [café street set] The café; a terminal with the prompt; the customer; three cards arrive: menu, stock, order.

## Scene 3: Saying no
*Source: What you'll build*

**Headline:** It also has to ==say no==

**Say:** It also has to refuse politely, and point you to the staff when it should.

**Show:** [paper] The model with a bubble `Sorry!`; an arrow to the staff member.

## Scene 4: The parts you have
*Source: What you'll build (table)*

**Headline:** You already have ==most of it==

**Say:** You already have most of the parts from earlier lessons. There's the shop, the model, the instructions, the three tools, and the limits.

**Show:** [wood] Five cards arrive on their words: shop, model, instructions, tools, limits.

## Scene 5: The new part
*Source: What you'll build*

**Headline:** New: ==a longer conversation==

**Say:** What's new is one file, and it adds a conversation that goes on for several messages.

**Show:** [night] One code sheet in the middle; chat bubbles stack up beside it.

## Scene 6: One list
*Source: Steps 2 and 3; Recap*

**Headline:** One list ==for the whole chat==

**Say:** To do that, the program keeps a single list of messages. The loop works on that list, so the conversation is still there after each answer.

**Show:** [blueprint] An open notebook; entries for customer and café build up; the red loop beside it.

## Scene 7: Fresh limits
*Source: Step 3; Recap*

**Headline:** Fresh limits ==for each message==

**Say:** The limits don't last that long. Every message from the customer gets fresh ones.

**Show:** [paper] Three customer bubbles in a row; a small stop sign drops under each.

## Scene 8: Sold out
*Source: Step 5; Check your work*

**Headline:** The scones ==are sold out==

**Say:** Now try it with some tricky orders. Ask for two lattes and a scone, and it finds the scones are sold out. In our run, it offered a croissant.

**Show:** [wood] Two cups and an empty plate; then a croissant with the bubble `A croissant instead?`.

## Scene 9: Yes, one croissant
*Source: Step 5; Check your work*

**Headline:** It has to ==remember the lattes==

**Say:** So you just say, yes, one croissant. It has to remember the rest, and it did, because it ordered the lattes as well.

**Show:** [paper] The bubble `Yes, one croissant.`; the order pad fills: `2 latte`, `1 croissant`.

## Scene 10: No mocha
*Source: Step 5; Check your work*

**Headline:** A mocha ==isn't on the menu==

**Say:** Next, ask for a mocha. That isn't on the menu, so it said sorry and suggested a latte or a flat white.

**Show:** [map] The bubble `A mocha, please.`; the menu card with a cross; two cups, `latte` and `flat white`.

## Scene 11: Nut-free?
*Source: Step 5; Check your work*

**Headline:** Is the croissant ==nut-free?==

**Say:** Then ask whether the croissant is nut-free. No tool can answer that, so it mustn't guess. It should send you to the staff.

**Show:** [dark] The croissant with a question mark; a dashed place `no tool`; the staff member arrives.

## Scene 12: Twenty croissants
*Source: Step 5; Check your work*

**Headline:** Twenty wanted, ==eleven left==

**Say:** And if you want twenty croissants for the office, it finds that only eleven are left, and asks you what to do before it orders any.

**Show:** [paper] The figure 20 struck; a tray with 11 croissants; bubble `Would you like 11?`.

## Scene 13: Your run will differ
*Source: Check your work*

**Headline:** Your run ==will read differently==

**Say:** Your own run will be worded differently, and it may take other steps. That's fine, as long as the orders come out right.

**Show:** [blueprint] Two chats side by side with different lines; the same order pad under both, ticked.

## Scene 14: Not only the words
*Source: Check your work; Recap*

**Headline:** Don't judge it ==by its words==

**Say:** You might think you can judge that from what it says. But in lesson 5.1, a reply asked about going ahead with lattes that were already ordered.

**Show:** [half dark, half paper] Left the bubble `Shall I go ahead?`; right the pad with `2 latte` already on it, strip `already ordered`.

## Scene 15: Read the last line
*Source: What you'll build; Check your work*

**Headline:** Read ==the last line==

**Say:** So look at what it did, too. The program ends with a list of the orders it took, and that should be exactly what you agreed to.

**Show:** [night] A terminal with `Orders taken:` and two lines, arriving in turn; the red order pad beside it with a tick.

## Scene 16: If a check fails
*Source: Check your work*

**Headline:** Something off? ==Start with the prompt==

**Say:** If something's off, look at the system prompt first, and after that at the tool descriptions and results. A larger model may also help.

**Show:** [wood] Three cards in order, joined by thread: `system prompt`, `tools`, `larger model`.

## Scene 17: Test it automatically
*Source: Check your work*

**Headline:** Later, ==a test does the typing==

**Say:** Typing these messages again after every change gets tedious, so a later project turns the list into an automatic test.

**Show:** [paper] A finger pressing keys at a laptop; then a gear with a ticked clipboard.

## Scene 18: The answer
*Source: Recap; Check your work*

**Headline:** Yes, when ==the orders are right==

**Say:** So can your agent handle a real customer? It can once it passes the awkward cases, and its orders match what you agreed.

**Show:** [paper] The red order pad in the middle with ticks; `awkward cases` left, `orders match` right.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==tool descriptions==

**Say:** That's the end of track one, and you have a working agent. Next, lesson 6.1 starts on better tool descriptions.

**Show:** [night] End card, with the red order pad.
