---
lesson: output-validation
number: "7.2"
title: "Output validation"
style: paper
topic: "Output validation"
question: "Can you trust an answer that looks right?"
motif: "red magnifying glass"
next: { number: "8.1", title: "The context window" }
url: https://learn-with-will.github.io/ai-agents/lesson/output-validation
---

# Script: Output validation

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: a star cookie is an answer in the right shape (from 7.1), the model a blue machine head, your code a laptop. The red
magnifying glass is the motif: the check your own code makes on the values.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** Can you trust an answer ==that looks right?==

**Say:** Can you trust an answer that looks right? You need output validation to find out.

**Show:** [paper] The question. On the right the red magnifying glass.

## Scene 2: All the right shape
*Source: Why you need it*

**Headline:** Every order has ==the right shape==

**Say:** In the last lesson, the café got its email orders back as neat data. Every order now has the right shape, but have a look at what's in them.

**Show:** [wood] Four star cookies in a row, all alike; strips `right shape` and `but what's inside?`.

## Scene 3: A typo and a mocha
*Source: Why you need it*

**Headline:** A typo, ==and a mocha==

**Say:** One is for a croissant, misspelled just the way the customer typed it. Another is for a mocha, and the café doesn't sell those.

**Show:** [paper] Two order cards: `croisant`, with the croissant; `mocha`, with a cup and a cross.

## Scene 4: Too many croissants
*Source: Why you need it*

**Headline:** Four hundred ==croissants?==

**Say:** Then there's one for four hundred croissants, when the customer wrote forty. And even forty is too many, because only twelve are left.

**Show:** [map] The figure 400; the note `customer wrote 40`; the tray with 12; strip `12 left`.

## Scene 5: The till takes them all
*Source: Why you need it; Recap*

**Headline:** The till would ==take them all==

**Say:** The till would accept every one of those. A schema only checks the shape, and it has no idea what this café sells.

**Show:** [dark] The till with four tickets going in, each with a tick; strip `no idea`.

## Scene 6: Checks that know the café
*Source: Why you need it*

**Headline:** Checks that ==know the café==

**Say:** So you need checks that know the café, its menu and its stock. That sounds like a lot, but it's ordinary code.

**Show:** [café street set] The red magnifying glass over the café; the laptop; strip `ordinary code`.

## Scene 7: Three checks
*Source: Checks a schema can't make*

**Headline:** Menu, stock, ==and is it empty?==

**Say:** Is the item on the menu? Is there enough of it left today? And is there anything in the order at all?

**Show:** [paper] Three cards arrive on their questions: menu, stock, empty order.

## Scene 8: Say what's wrong
*Source: Checks a schema can't make*

**Headline:** Name the problem ==in a sentence==

**Say:** When a check fails, it writes the problem down as a sentence the model can use. This item isn't on the menu, it says, and here's what is.

**Show:** [blueprint] The card `problem`: `'croisant' is not on the menu`; then the list of real items.

## Scene 9: Ask once more
*Source: One retry*

**Headline:** Send it back, ==ask once more==

**Say:** Some problems are only reading mistakes, and the model can fix those once it knows what's wrong. So you send the problems back and ask one more time.

**Show:** [paper] The model and the laptop; the problem card travels back along a thread to the model; strip `one more time`.

## Scene 10: The typo, fixed
*Source: Try it*

**Headline:** The second answer ==was right==

**Say:** That's what happened with the misspelled croissant. The model saw the problem and the real menu, and its second answer was right.

**Show:** [night] Two order cards: `croisant` with a cross, an arrow, `croissant` with a tick.

## Scene 11: Why only once?
*Source: One retry*

**Headline:** Why ask ==only once?==

**Say:** But why ask only once? Every retry costs a request and some time, and if a clear explanation didn't help, it probably wasn't a reading mistake.

**Show:** [wood] A coin and a clock; the stop sign after one turn of the loop.

## Scene 12: Forty is what they want
*Source: One retry; Try it*

**Headline:** Asking again ==doesn't bake croissants==

**Say:** Think of the forty croissants. That's what the customer asked for, and however often the model looks at it, there are still only twelve.

**Show:** [paper] The bubble `40 croissants, please.`; the tray with 12; the loop still turning; strip `still 12`.

## Scene 13: A person takes over
*Source: Handing over to a person*

**Headline:** Then a person ==takes over==

**Say:** So that order goes to a person, together with the message and the list of problems. They can call the office and offer the twelve.

**Show:** [map] A thread to the staff member; the envelope and the problem list; the bubble `Would 12 do?`.

## Scene 14: Not a failure
*Source: Handing over to a person*

**Headline:** Better than ==four hundred==

**Say:** Your program hasn't failed when that happens. A till that quietly accepted four hundred would be a lot worse.

**Show:** [half dark, half paper] Left the till with `400` and a tick; right the staff member with the order; strips `much worse` and `not a failure`.

## Scene 15: Are you sure?
*Source: Try it (You might think)*

**Headline:** "Are you sure?" ==isn't enough==

**Say:** You might think you could ask the model to check its own answer. But "are you sure?" gives it nothing new. The retry worked because your code named the problem.

**Show:** [night] The bubble `Are you sure?` and the model with a question mark; then the problem card, marked.

## Scene 16: Don't let it change the order
*Source: Common mistakes*

**Headline:** Watch for ==a changed order==

**Say:** Watch out for one more thing. The model may lower the quantity just to pass the check, so compare the new order with the message, or ask the customer.

**Show:** [wood] The message `40`; the corrected order `12`, marked; the red magnifying glass between them.

## Scene 17: The answer
*Source: Recap*

**Headline:** Check the values, ==then trust it==

**Say:** So can you trust an answer that looks right? Only once your own code has checked the values. And what it can't fix goes to a person.

**Show:** [paper] The star cookie under the red magnifying glass, a tick; an arrow to the staff member.

## Scene 18: Next
*Source: closing line; front matter next*

**Headline:** Next: ==the context window==

**Say:** Next, chapter eight looks at everything the model reads on each request, and what happens when that gets too much.

**Show:** [night] End card, with the red magnifying glass.
