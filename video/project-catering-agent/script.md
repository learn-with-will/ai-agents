---
lesson: project-catering-agent
number: "14.5"
title: "Project: the café's catering agent"
style: paper
topic: "Catering agent"
question: "Can an agent quote lunch for forty?"
motif: "red lunch box"
next: { number: "15.1", title: "Prompt injection" }
url: https://learn-with-will.github.io/ai-agents/lesson/project-catering-agent
---

# Script: Project: the café's catering agent

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red lunch box is the motif: the catering order. Red clipboard = the plan, red calculator = a check done in code, green wrap = the vegan main (all from chapter 12). Blue card = tool call, green card = result.

---

## Scene 1: The question
*Source: What you'll build*

**Headline:** Can an agent quote ==lunch for forty?==

**Say:** Can an agent quote lunch for forty? In this project you'll build a catering agent that prepares the quote, while your code does the sums.

**Show:** [paper] The question. On the right the red lunch box.

## Scene 2: The request
*Source: What you'll build*

**Headline:** Forty guests, ==ten of them vegan==

**Say:** Here is the request. It's lunch for forty on Friday, ten of them vegan, with a main and a lemonade each, delivery please.

**Show:** [café street set] The guest; a memo with the request arriving line by line.

## Scene 3: An hour of work
*Source: What you'll build*

**Headline:** It used to take ==an hour==

**Say:** That took the owner an hour with the catering menu, the stock list and a calculator.

**Show:** [wood] The owner; menu board, stock list, calculator; a clock.

## Scene 4: You have the parts
*Source: What you'll build*

**Headline:** Most parts ==are ready==

**Say:** You already have most of it from earlier lessons. There's the search, the planner, the loop and the quote check, and one new file joins them up.

**Show:** [blueprint] Four cards arrive; threads into a laptop.

## Scene 5: The agent's job
*Source: What you'll build*

**Headline:** Notes, plan, stock, ==then a quote==

**Say:** First, the agent reads the café's catering notes and writes a plan. Then it checks the menu and Friday's stock, and proposes a quote.

**Show:** [paper] Blue head; binder, clipboard, stock list, quote, joined by threads.

## Scene 6: It can't order
*Source: Step 1*

**Headline:** It can read, ==but it can't order==

**Say:** It can read and plan, but it has no tool that orders anything or writes to a supplier.

**Show:** [night] Magnifier and clipboard ticked; order pad and envelope crossed.

## Scene 7: Text into data
*Source: Step 4*

**Headline:** A second request ==makes it data==

**Say:** A second request turns its answer into data. That one starts a new conversation with only the customer's request and the answer, which is cheaper than sending the whole history.

**Show:** [wood] A text page, the red cookie cutter, a card of data; a thick notebook greyed.

## Scene 8: No price field
*Source: Step 2*

**Headline:** There's no field ==for the total==

**Say:** The data has no field for prices or a total, because the model doesn't get to calculate them.

**Show:** [paper] A data card: guests, vegan guests, lines, notes; two dashed gaps for price and total.

## Scene 9: Code does the sums
*Source: Step 3*

**Headline:** Your code ==does the sums==

**Say:** That's a job for your code. It adds up the prices, finds what's short, and runs the check on the quote.

**Show:** [blueprint] The red calculator; three strips arriving.

## Scene 10: A draft
*Source: What you'll build; Step 4*

**Headline:** A shortage becomes ==a draft==

**Say:** If something is short, the code saves a draft order for the supplier. Nothing is sent, because the owner has to approve it first.

**Show:** [paper] An order sheet stamped DRAFT; the owner; an envelope behind a barrier.

## Scene 11: Our run
*Source: Check your work*

**Headline:** Only ==six vegan wraps==

**Say:** When we ran it, the agent searched the notes, checked the stock, and found that only six vegan wraps can be ready on Friday.

**Show:** [night] Blue calls, green results; six green wraps, four ghosts.

## Scene 12: The total
*Source: Check your work*

**Headline:** The total ==comes from code==

**Say:** The quote has ten wraps, thirty chicken sandwiches and forty lemonades, and the code adds that up to €345.00.

**Show:** [wood] Three rows with a prop and a count; the calculator shows 345.00.

## Scene 13: Four short
*Source: Check your work*

**Headline:** Four wraps ==go on the draft==

**Say:** The check reports the shortage, and the four missing wraps go into the draft for the supplier.

**Show:** [dark] Ten places, six filled; a thread from the four ghosts to the draft.

## Scene 14: Not confirmed
*Source: Check your work*

**Headline:** Nobody ==confirmed the delivery==

**Say:** The run passes, but a person should still read the answer. The agent wrote that delivery is confirmed, and nobody has confirmed anything.

**Show:** [paper] The agent's bubble `Delivery is confirmed`; a red strip `by whom?`; the staff member with an eye.

## Scene 15: Two kilometres
*Source: Check your work*

**Headline:** How far ==is the customer?==

**Say:** The café's notes only say that it delivers to groups of this size within two kilometres, and nobody asked where the customer is.

**Show:** [map] The shop, a red circle of 2 km, a pin with a question mark outside.

## Scene 16: One letter
*Source: Check your work*

**Headline:** Plain text ==broke the check==

**Say:** In an earlier version, the model wrote the item its own way, the check knew no such item, and it reported a quote with no mains at all.

**Show:** [night] The card `Vegan wraps` against the menu's `vegan wrap`; a red cross; `no mains`.

## Scene 17: Only these names
*Source: Check your work*

**Headline:** Allow only ==the real names==

**Say:** Now the data only accepts the names on the list, and the quote comes back with the right ones.

**Show:** [wood] The red cookie cutter; the list of five items; tick.

## Scene 18: Your turn
*Source: Check your work*

**Headline:** Try two ==that should fail==

**Say:** Then try two requests that shouldn't get a normal quote. Lunch for five tomorrow is too small and too late, and forty vegans need far more wraps than there are.

**Show:** [paper] Two memos, each with a red strip.

## Scene 19: The answer
*Source: Recap*

**Headline:** Agent proposes, code checks, ==a person decides==

**Say:** So can an agent quote lunch for forty? Yes, as long as the agent only proposes, your code calculates and checks, and a person decides.

**Show:** [paper] The red lunch box in the middle; the blue head, the calculator and the owner round it.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==messages that try to trick them==

**Say:** That's the end of track two. Next come messages that try to trick your agents.

**Show:** [night] End card, with the red lunch box.
