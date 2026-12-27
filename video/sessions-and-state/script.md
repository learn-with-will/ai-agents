---
lesson: sessions-and-state
number: "20.5"
title: "Sessions and state"
style: paper
topic: "Sessions and state"
question: "How can an agent stop without forgetting everything?"
motif: "red floppy disk"
next: { number: "20.6", title: "Versions and rollouts" }
url: https://learn-with-will.github.io/ai-agents/lesson/sessions-and-state
---

# Script: Sessions and state

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red floppy disk is the motif: the saved work. Blue head = the model, green jumper = the owner, blue card = a tool call, green card = its result.

---

## Scene 1: The question
*Source: Why you need it*

**Headline:** How can an agent stop ==without forgetting everything?==

**Say:** How can an agent stop without forgetting everything? It has to save its work, and that's what sessions and state are for.

**Show:** [paper] The question. On the right the red floppy disk.

## Scene 2: At the market
*Source: Why you need it*

**Headline:** The owner ==is at the market==

**Say:** The café's owner wants to approve large orders. But today they're at the market, and they won't be back until the evening.

**Show:** [café street set] The big order; the empty place of the owner.

## Scene 3: Gone
*Source: Why you need it*

**Headline:** A restart ==wipes the memory==

**Say:** The agent can't wait in memory all day, because if the server restarts, everything is gone.

**Show:** [dark] The memory stick; its entries vanish.

## Scene 4: Save, stop, continue
*Source: Why you need it*

**Headline:** Save, stop, ==continue later==

**Say:** So it saves its work and stops, and later it continues, perhaps on another computer.

**Show:** [night] Laptop, floppy disk, another laptop.

## Scene 5: Two words
*Source: Why you need it*

**Headline:** A session ==has a state==

**Say:** One conversation, with everything needed to continue it, is a session. And its state tells you where the work stands at a certain moment.

**Show:** [wood] The folder `session`; a marker `state` on a line.

## Scene 6: The messages
*Source: What to save*

**Headline:** Mostly, ==it's the messages==

**Say:** For our agents, the list of messages is almost everything. It holds the customer's words, the model's replies and the results of the tools.

**Show:** [paper] Three entries stack up.

## Scene 7: Two more things
*Source: What to save*

**Headline:** Its status, ==and who said yes==

**Say:** Two things come with it: whether the session is running, waiting or done, and which calls a person has approved.

**Show:** [blueprint] A card with status and approved.

## Scene 8: Complete
*Source: What to save*

**Headline:** Save the ==whole reply==

**Say:** Save the replies complete. If you keep only the text, the tool calls and the reasoning are missing, and the conversation can't continue.

**Show:** [wood] A reply with three parts; two are dashed.

## Scene 9: Every step
*Source: Save after every step*

**Headline:** Save ==after every step==

**Say:** And save after every step. If you only save at the end, a crash in the middle takes the whole run with it.

**Show:** [map] A line of steps with a small disk under each.

## Scene 10: Swap it in
*Source: What to save*

**Headline:** Never write over ==the only copy==

**Say:** Be careful with the file, too. Write a temporary one first and then swap it in, so if the power fails, the old one is still complete.

**Show:** [night] The old file, a dashed new one, the swap.

## Scene 11: The last message
*Source: Save after every step*

**Headline:** Look at ==the last message==

**Say:** When the agent starts again, it loads the saved file and looks at the last message, because that shows where to go on.

**Show:** [paper] The list with the last entry under the magnifier.

## Scene 12: Done or tools
*Source: Save after every step*

**Headline:** Finished, ==or tools to run==

**Say:** A finished reply means the session is done. If it's a tool call that hasn't been answered yet, the tool runs now.

**Show:** [blueprint] Two rows: reply to tick, call to wrench.

## Scene 13: Waiting
*Source: Save after every step*

**Headline:** Needs a yes? ==Wait and stop.==

**Say:** But if that call needs approval, the agent saves the session as waiting and stops, so nothing stays in memory.

**Show:** [night] The barrier, the disk `waiting`, the dark laptop.

## Scene 14: The owner agrees
*Source: Save after every step*

**Headline:** A yes ==starts it again==

**Say:** When the owner agrees, another program adds the approval and starts the session again.

**Show:** [wood] The owner, the rubber stamp, the loop.

## Scene 15: Twelve lattes
*Source: Try it*

**Headline:** 12 lattes: ==wait, then order==

**Say:** We tried this with an order for twelve lattes. The program stopped and waited for a yes, and then it placed the order.

**Show:** [café street set] The tray of cups; the three stages.

## Scene 16: A crash
*Source: Try it*

**Headline:** As if ==the saves were lost==

**Say:** Then we acted as if a crash had lost the last saves. So the program started from an older file, and the same call ran a second time.

**Show:** [dark] The line jumps back to the older disk.

## Scene 17: One order
*Source: Try it*

**Headline:** Still ==only one order==

**Say:** The shop still has one order, because the program remembers each call by its ID and returned the old result.

**Show:** [paper] The order pad with one line; the second ticket turned away.

## Scene 18: How long
*Source: How long to keep them*

**Headline:** Then ==delete them==

**Say:** Sessions contain what customers wrote. So decide how long you keep them, and after that, delete them automatically.

**Show:** [blueprint] Folders in a row; the oldest one is cut.

## Scene 19: The answer
*Source: Recap*

**Headline:** Save each step, ==start from there==

**Say:** So how can an agent stop without forgetting everything? It saves after every step, and it always starts from what it saved.

**Show:** [paper] The red floppy disk in the middle; two strips.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==change it safely==

**Say:** Next, you'll change a running agent safely.

**Show:** [night] End card, with the red floppy disk.
