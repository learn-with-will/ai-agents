---
lesson: subagents
number: "14.2"
title: "Subagents"
style: paper
topic: "Subagents"
question: "How does one agent put another to work?"
motif: "red envelope"
next: { number: "14.3", title: "Agent communication" }
url: https://learn-with-will.github.io/ai-agents/lesson/subagents
---

# Script: Subagents

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red envelope is the motif: the task a helper gets, and all it gets. Blue head = the lead agent, red heads = subagents (from 14.1). Blue card = tool call, green card = result.

---

## Scene 1: The question
*Source: summary; definition*

**Headline:** How does one agent ==put another to work?==

**Say:** How does one agent put another to work? It uses a tool, and the agents it starts that way are called subagents.

**Show:** [paper] The question. On the right the red envelope.

## Scene 2: Forty coffees
*Source: Why you need it*

**Headline:** Coffee and a pastry ==for forty people==

**Say:** Say a customer asks for coffee and a pastry for forty people today. The answer needs the menu and the stock of several items.

**Show:** [café street set] The guest and their bubble; the menu board and stock cards arrive.

## Scene 3: Two reports
*Source: Why you need it*

**Headline:** Do it all, ==or read two reports==

**Say:** The catering agent could look everything up itself. Or it could hand the lookups to helpers, and just read two short reports.

**Show:** [wood] The blue head with a pile of green results, then two red heads, each with a small note.

## Scene 4: The parts you have
*Source: Why you need it*

**Headline:** It's ==the same agent loop==

**Say:** It sounds like new machinery, but you have the parts. A subagent is the agent loop from chapter five, with its own instructions and tools.

**Show:** [blueprint] The red loop arrow with a red head inside; a page and a wrench beside it.

## Scene 5: The delegate tool
*Source: The delegate tool*

**Headline:** A tool that ==starts a helper==

**Say:** The lead agent starts it through a tool called delegate. You give that tool a task, and it runs the helper's whole loop.

**Show:** [paper] Blue head, blue card `delegate`, the red envelope carried to a red head, a loop turning.

## Scene 6: A new list
*Source: The delegate tool*

**Headline:** A new list ==holds only the task==

**Say:** The loop gets a new list of messages with nothing in it but the task, and that's what gives the helper a conversation of its own.

**Show:** [night] A full notebook page beside a fresh one with one line, the envelope on it.

## Scene 7: Read-only
*Source: The delegate tool*

**Headline:** Two tools, ==and both only read==

**Say:** Our helper has two tools, one for the menu and one for the stock. Both only read, so it can't order anything.

**Show:** [wood] Menu board and a magnifier for stock, ticked; the order pad with a red cross.

## Scene 8: Limits
*Source: The delegate tool*

**Headline:** Its own limit, ==a smaller model==

**Say:** It has a step limit of its own as well, and it runs on a smaller model, because lookups are easy.

**Show:** [map] The stop sign; a big blue head and a small red one.

## Scene 9: All it knows
*Source: The brief*

**Headline:** The helper ==knows only the task==

**Say:** The helper knows only what's in that task. It can't see what the customer wrote, and it can't ask you what you meant.

**Show:** [dark] The red head and the open envelope; the guest's bubble greyed out behind a barrier.

## Scene 10: Vague tasks
*Source: The brief*

**Headline:** Vague tasks ==leave gaps==

**Say:** When Anthropic built its research system, vague tasks led the helpers to repeat each other's work, or to leave gaps.

**Show:** [paper] A task `check the stock`; two red heads with the same card, and a dashed gap.

## Scene 11: A good task
*Source: The brief*

**Headline:** What ==a good task== says

**Say:** So a good task gives the goal, the form of the answer, some hints about tools and sources, and clear limits.

**Show:** [wood] The envelope open; a card with four rows arriving on their words.

## Scene 12: At the café
*Source: The brief*

**Headline:** Drinks only, ==and leave out food==

**Say:** At the café, that could be to find the drinks, return the item, price and portions, and leave out food.

**Show:** [paper] The task card: find, return, leave out; a cup ticked, a croissant crossed.

## Scene 13: Two helpers go
*Source: Try it*

**Headline:** One for coffee, ==one for pastry==

**Say:** When we ran it, the lead agent sent one helper after coffee and another after pastry, and between them they made six tool calls.

**Show:** [blueprint] Blue head; two envelopes go to two red heads; three blue cards under each.

## Scene 14: What the lead read
*Source: Try it*

**Headline:** The lead read ==two reports==

**Say:** The lead agent read none of those results, only two reports, so its second request came to just nine hundred and thirty-one tokens.

**Show:** [night] Six green cards on the helpers' side; two notes on the lead's side; figure 931.

## Scene 15: The answer
*Source: Try it*

**Headline:** Twelve croissants, ==forty people==

**Say:** It saw that twelve croissants aren't enough for forty people, though it missed that the lattes and flat whites would cover everyone twice.

**Show:** [wood] The tray with twelve croissants and a red strip; two cups `40` and `40`.

## Scene 16: First try
*Source: Try it*

**Headline:** There is ==no item called coffee==

**Say:** Our first try went wrong. The lead agent asked for coffee, so the helper checked the stock of coffee, and reported that there was none.

**Show:** [paper] Envelope `coffee`; blue call `stock: coffee`; green result; a red strip.

## Scene 17: The menu first
*Source: Try it*

**Headline:** Read ==the menu first==

**Say:** Now the helper's instructions tell it to read the menu first, because coffee is a customer's word and the menu says latte.

**Show:** [map] The menu board; `coffee` threads to `latte` and `flat white`.

## Scene 18: Small questions
*Source: Try it; Common mistakes*

**Headline:** A small question ==needs one agent==

**Say:** For a question this small, a single agent usually wins. And keep the reports short, or the lead agent's conversation fills up after all.

**Show:** [night] The blue head alone on a podium; an open case filling with long reports.

## Scene 19: The answer to the question
*Source: Recap*

**Headline:** A tool, a clear task, ==a short report==

**Say:** So how does one agent put another to work? With a tool that takes a clear task, runs a loop of its own, and brings back a short report.

**Show:** [paper] The red envelope goes from the blue head to the red head, a note comes back.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==other ways to pass on work==

**Say:** Next, we'll look at the other ways agents pass on work.

**Show:** [night] End card, with the red envelope.
