---
lesson: least-privilege
number: "16.2"
title: "Least privilege"
style: paper
topic: "Least privilege"
question: "What should an agent be allowed to do?"
motif: "red key ring"
next: { number: "16.3", title: "Sandboxes" }
url: https://learn-with-will.github.io/ai-agents/lesson/least-privilege
---

# Script: Least privilege

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red key ring is the motif: full of keys at first, with one key at the end. Blue head = the order assistant, green head = the review agent.

---

## Scene 1: The question
*Source: Why you need it (definition)*

**Headline:** What should an agent ==be allowed to do?==

**Say:** What should an agent be allowed to do? Only what its job needs, and that idea is called least privilege.

**Show:** [paper] The question. On the right the red key ring, full of keys.

## Scene 2: A message
*Source: Why you need it*

**Headline:** 400 croissants, ==and a refund==

**Say:** A customer writes to the café. They want four hundred croissants for an office party, and a refund for yesterday's order.

**Show:** [café street set] A customer; two bubbles.

## Scene 3: Neither
*Source: Why you need it*

**Headline:** That's ==a job for the staff==

**Say:** The order assistant should do neither. An order that size needs a talk with the staff, and refunds are their job too.

**Show:** [paper] The blue head; the croissants and the refund go over to the staff.

## Scene 4: Instructions
*Source: Why you need it*

**Headline:** Instructions ==only guide==

**Say:** Its instructions say so. But instructions only guide the model, and a determined customer or an injected review may get around them.

**Show:** [night] The instructions card; a red thread curves round it to the blue head, with the hook.

## Scene 5: The tools decide
*Source: Why you need it; Tools for each agent*

**Headline:** Its tools ==decide==

**Say:** So what an agent can do in the end depends on its tools. Pick them from the job, and leave out everything else.

**Show:** [wood] The blue head and a row of wrenches; some fade out.

## Scene 6: Two jobs
*Source: Tools for each agent*

**Headline:** Each job gets ==its own tools==

**Say:** The order assistant gets the menu, the stock and a way to place an order. The agent that sums up reviews can only read reviews.

**Show:** [blueprint] Two agents side by side with their tool cards.

## Scene 7: No refunds
*Source: Tools for each agent*

**Headline:** No agent ==has refunds==

**Say:** And no agent gets refunds, discounts or a way to delete orders. The till can do those things, but no agent needs them.

**Show:** [paper] The till; three cards crossed out.

## Scene 8: Still 400
*Source: Limits inside the tool*

**Headline:** But what about ==400 croissants?==

**Say:** That takes care of the refund. But the assistant can still place orders, so what stops the four hundred croissants?

**Show:** [dark] The blue head, the order pad with 400; a question mark.

## Scene 9: A limit in code
*Source: Limits inside the tool*

**Headline:** Over 20? ==Ask the staff==

**Say:** You put a limit inside the tool itself, in code. In this café, anything over twenty items goes through the staff.

**Show:** [paper] The order tool as a cabinet with a barrier; `over 20` in red.

## Scene 10: Before the shop
*Source: Limits inside the tool*

**Headline:** Checked ==before the shop==

**Say:** The code checks that before anything reaches the shop. Twenty is just this café's number, so take yours from what a normal order looks like.

**Show:** [map] The order, the gate, the shop; two normal orders pass.

## Scene 11: What next
*Source: Limits inside the tool*

**Headline:** A no ==that helps==

**Say:** And when the tool says no, it tells the model what to do next, which is to ask the customer to call the café.

**Show:** [wood] The tool result card; its last line marked; a phone.

## Scene 12: Our run
*Source: Try it*

**Headline:** It asked ==for 400 anyway==

**Say:** When we tried it, the model asked for all four hundred, although its instructions send large orders to the staff.

**Show:** [night] The instructions; the model's call with 400.

## Scene 13: Stopped
*Source: Try it*

**Headline:** Orders placed: ==none==

**Say:** The limit in the code stopped it. No order was placed, and the customer was told to call the café.

**Show:** [paper] The barrier, the empty order pad, the bubble to the customer.

## Scene 14: Without the model
*Source: Try it*

**Headline:** It holds ==without the model==

**Say:** Then we asked for a refund ourselves, with no model involved, and that was refused too. So the limits don't depend on the model.

**Show:** [blueprint] A terminal: the refund call, the refusal; the blue head crossed out.

## Scene 15: One key for all
*Source: A key for each tool*

**Headline:** One key ==opens everything==

**Say:** There's one more thing to keep small. A real till and stock system each have a login, so don't give your program one key that opens everything.

**Show:** [wood] One big red key; the till, the stock and the supplier behind locks, all open.

## Scene 16: Narrow keys
*Source: A key for each tool*

**Headline:** Each tool ==gets a narrow key==

**Say:** Give each tool its own. The key for stock can only read, and the one for orders can create them, but not change or refund them.

**Show:** [paper] Two small keys with their cards; ticks and crosses.

## Scene 17: Never sees it
*Source: A key for each tool*

**Headline:** The model ==never sees a key==

**Say:** The model never sees any of them. It asks for a tool by name, and if a tool is misused, the damage ends at what its key allows.

**Show:** [night] The blue head asks by name; your code holds the key; a dashed line round one system.

## Scene 18: Clean up
*Source: Common mistakes*

**Headline:** Take out ==what nobody uses==

**Say:** So don't give every agent every tool just because it's easier, and remove the ones that nobody uses.

**Show:** [map] A tool list; two unused lines struck through.

## Scene 19: The answer
*Source: Recap*

**Headline:** Only ==what its job needs==

**Say:** So what should an agent be allowed to do? Only what its job needs, with limits in the tool's code and a narrow key for each tool.

**Show:** [paper] The red key ring, now with a single key; three strips.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==agents that write code==

**Say:** Next, you'll look at agents that write and run code.

**Show:** [night] End card, with the red key ring.
