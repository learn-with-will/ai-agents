---
lesson: tool-results
number: "6.2"
title: "Tool results"
style: paper
topic: "Tool results"
question: "What should a tool send back?"
motif: "red tray"
next: { number: "7.1", title: "Structured outputs" }
url: https://learn-with-will.github.io/ai-agents/lesson/tool-results
---

# Script: Tool results

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code a laptop, results are cards. The red tray is the motif: whatever a tool
hands to the model comes on it. It is empty at the start and carries one short, labelled card at the end.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** What should a tool ==send back?==

**Say:** What should a tool send back? The model reads all of your tool results, so it pays to get them right.

**Show:** [paper] The question. On the right the red tray, empty.

## Scene 2: A bad quantity
*Source: Why you need it*

**Headline:** A quantity ==that went wrong==

**Say:** In lesson 5.2, a bad quantity went into a tool, and what came back was a raw error, straight from Python.

**Show:** [wood] The till with a card `quantity: two`; an arrow back with a terminal showing `TypeError`.

## Scene 3: True, but no help
*Source: Why you need it*

**Headline:** True, and ==not much help==

**Say:** That was true, but not much help. It didn't say which value was wrong, or what the model should send instead.

**Show:** [paper] The model with the error slip; two bubbles: `Which value?` and `What instead?`.

## Scene 4: Too much
*Source: Why you need it*

**Headline:** Or it sends ==far too much==

**Say:** You can also go wrong the other way, and hand over a whole database record when the model only asked about one croissant.

**Show:** [map] A croissant and the question `Any croissants left?`; a database; a tall stack of record rows arrives.

## Scene 5: Read again and again
*Source: Why you need it; Return what the next step needs*

**Headline:** It's read on ==every later step==

**Say:** And the model doesn't read a result only once. It reads it again on every later step, and each time you pay for those tokens.

**Show:** [night] One result card and the model; a row of steps, a coin landing under each.

## Scene 6: What the next step needs
*Source: Return what the next step needs*

**Headline:** Send what ==the next step needs==

**Say:** So ask what the next step needs. For the café, that's one short line for each item, with its name, its price and how many are left.

**Show:** [paper] The red tray with one card on it; name, price and stock arrive on their words.

## Scene 7: What stays out
*Source: Return what the next step needs*

**Headline:** Leave out ==the rest==

**Say:** The supplier's number and the time of the last update stay out, because they can confuse the model.

**Show:** [wood] Two cards, `supplier no.` and `last update`, each struck through; strip `leave out`.

## Scene 8: A limit
*Source: Return what the next step needs*

**Headline:** Give long results ==a limit==

**Say:** Some results could get long, so give those a limit. Our menu search shows five items at most.

**Show:** [paper] A long strip of rows; scissors cut it after the fifth; the figure 5.

## Scene 9: Say that you cut it
*Source: Return what the next step needs; Common mistakes*

**Headline:** If you cut it, ==say so==

**Say:** And when you cut something, say so, and say how to get the rest. Otherwise the model takes the part it can see for the whole thing.

**Show:** [blueprint] The short card with two marked lines, `showing 5, not all` and `use a longer query`; the model with the bubble `So that's all?`.

## Scene 10: Nothing found
*Source: Return what the next step needs; Common mistakes*

**Headline:** Nothing found ==is an answer==

**Say:** What if a search finds nothing? That's still an answer, so give a hint with it. There's no match for croissants, but there is a similar name, croissant.

**Show:** [paper] The search box `croissants`; the card `no match`; then the hint `similar: croissant` with the croissant.

## Scene 11: Two kinds of failure
*Source: Errors the model can use*

**Headline:** Two kinds ==of failure==

**Say:** Real failures come in two kinds: the ones the model can fix, and the ones it can't.

**Show:** [dark] A signpost with `can` and `can't`; a card on either side.

## Scene 12: One it can fix
*Source: Errors the model can use; Try it*

**Headline:** Did you mean ==flat white?==

**Say:** Say the model orders a flat white, but it leaves out a letter. The tool can say that isn't on the menu, and ask: did you mean flat white?

**Show:** [paper] The order card `flat whte`; the reply `Did you mean 'flat white'?` and the cup.

## Scene 13: The bad quantity, again
*Source: Errors the model can use; Try it*

**Headline:** The same mistake, ==a better message==

**Say:** And that bad quantity now comes back with a message that says it has to be a whole number, of one or more.

**Show:** [half dark, half paper] Left `TypeError`; right the card `a whole number, 1 or more` with a tick.

## Scene 14: One it can't fix
*Source: Errors the model can use*

**Headline:** Some things ==it can't fix==

**Say:** The other kind is a bug in your code, or a stock system that's down. Trying again won't help, and the model needs to know that.

**Show:** [server room set] A server that is down; the loop arrow, ghosted, with a cross.

## Scene 15: What to say then
*Source: Errors the model can use*

**Headline:** Don't retry, ==call a person==

**Say:** So the tool tells it not to retry, and to let the customer know that a member of staff will help.

**Show:** [paper] The model with the card `Don't retry`; the staff member arrives.

## Scene 16: The log
*Source: Errors the model can use; Recap*

**Headline:** Details go ==in your log==

**Say:** The technical details still matter, but to you. So they go in your log, and the model just gets an instruction.

**Show:** [night] The laptop; the error slip travels along a thread into a notebook labelled `Log`.

## Scene 17: Can't it work it out?
*Source: Try it (You might think)*

**Headline:** A guess ==costs a request==

**Say:** You might think the model is smart enough to work out what an error means. Sometimes it is, but a guess costs another request, and it may be wrong.

**Show:** [wood] The model with a question mark; a coin for `one more request`; strip `maybe wrong`.

## Scene 18: The answer
*Source: Recap; Try it (You might think)*

**Headline:** Short, labelled, ==and what to do==

**Say:** So what should a tool send back? Something short and clearly labelled. And when it fails, what went wrong and what to do about it.

**Show:** [paper] The red tray with one short card on it; strips `short`, `labelled`, `what went wrong` and `what to do`.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==structured outputs==

**Say:** Now your tools give the model something it can use. Next, lesson 7.1 gets answers from the model as data your code can read.

**Show:** [night] End card, with the red tray.
