---
lesson: agent-that-did-the-wrong-thing
number: "18.2"
title: "An agent that did the wrong thing"
style: paper
topic: "Debugging an agent"
question: "Where did your agent go wrong?"
motif: "red footprint"
next: { number: "18.3", title: "Production monitoring" }
url: https://learn-with-will.github.io/ai-agents/lesson/agent-that-did-the-wrong-thing
---

# Script: An agent that did the wrong thing

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red footprint is the motif: the first wrong step. The other footprints are the steps of the trace. Cream cups = teas.

---

## Scene 1: The question
*Source: Why it happens*

**Headline:** Where did your agent ==go wrong?==

**Say:** Where did your agent go wrong? Debugging an agent means finding its first wrong step, and the trace can show you where that is.

**Show:** [paper] The question. On the right a trail of dark footprints and the red footprint.

## Scene 2: Two, then three
*Source: What you see*

**Headline:** "Actually, ==make that three.=="

**Say:** A customer asks the café's assistant for two teas, and then changes their mind: "Actually, make that three." The replies sound right.

**Show:** [café street set] The customer with two bubbles; the blue head.

## Scene 3: Five teas
*Source: What you see*

**Headline:** The till says ==five teas==

**Say:** But at the counter, the till shows two orders, one for two teas and one for three. That makes five teas.

**Show:** [wood] The till; a row of two cups and a row of three; the strip `5 teas`.

## Scene 4: No error
*Source: What you see*

**Headline:** Nothing crashed, ==no error==

**Say:** And the system didn't warn anybody, because nothing crashed and no error was logged.

**Show:** [dark] A terminal with an empty error list.

## Scene 5: Go back
*Source: Why it happens*

**Headline:** Start at the end, ==go back==

**Say:** So you start from the wrong result and go back through the trace, until you reach the first step that was wrong.

**Show:** [night] Footprints from right to left; the first wrong one turns red.

## Scene 6: The first message
*Source: Why it happens*

**Headline:** The first message ==went fine==

**Say:** Here, the first message went fine. The assistant checked the stock once and placed one order for two teas.

**Show:** [paper] Two entries, check and order, each with a tick; the pad with two teas.

## Scene 7: The first wrong step
*Source: Why it happens*

**Headline:** The first ==wrong step==

**Say:** For the second message, it placed an order again, this time for three. That adds a new order and leaves the first one alone, so this is the first wrong step.

**Show:** [wood] The order pad gets a second line; the red footprint beside it.

## Scene 8: Why that call
*Source: Why it happens*

**Headline:** Why did it ==do that?==

**Say:** Now ask why the model made that call, and go through the possible causes in order. Did the instructions say what to do in this case?

**Show:** [blueprint] A clipboard of five causes; the first line arrives.

## Scene 9: Three more causes
*Source: Why it happens*

**Headline:** Description, result, ==search==

**Say:** Did the tool's description say what the tool really does? Did an earlier result mislead the model, or did a search return the wrong passage?

**Show:** [paper] Three cards: a tool label, a result tray, a search box.

## Scene 10: The model comes last
*Source: Why it happens*

**Headline:** Blame the model ==last==

**Say:** Only when all of that was clear should you blame the model. It's a tempting answer, because then the fault lies elsewhere.

**Show:** [night] The blue head at the end of a row of four ticked boxes.

## Scene 11: What we found
*Source: Why it happens*

**Headline:** The label ==never said it==

**Say:** In our case, the instructions said nothing about corrections, and the description never mentioned that every call adds a new order.

**Show:** [wood] The instructions with a dashed gap; the tool label with a dashed gap.

## Scene 12: No tool
*Source: Why it happens*

**Headline:** No tool ==to change an order==

**Say:** There wasn't a tool for changing an order either, so the model had no way to do the right thing.

**Show:** [blueprint] Two tools, and a dashed place where the third should be.

## Scene 13: The fix
*Source: How to fix it*

**Headline:** Fix ==the cause==

**Say:** So that's what we fixed. The description now says that each call adds an order, and a second tool changes one that's already placed.

**Show:** [paper] The tool label with its new line; the red wrench `change order`.

## Scene 14: Again
*Source: How to fix it*

**Headline:** One order, ==three teas==

**Say:** Then we played the same conversation again. The assistant changed its first order, and the shop had one order for three teas.

**Show:** [café street set] The pad: two teas struck out, three teas; three cups.

## Scene 15: Five more runs
*Source: How to fix it*

**Headline:** Five more runs, ==all right==

**Say:** One good run isn't proof, so we ran it five more times, and the shop ended with three teas every time.

**Show:** [night] Five green dots; three cups.

## Scene 16: Another mistake
*Source: Why it happens; How to fix it*

**Headline:** Confirmed, but ==never ordered==

**Say:** One conversation can hide more than one mistake, though. With the old tools, the model sometimes confirmed an order that it had never placed.

**Show:** [dark] The bubble `Two teas are ordered.` beside an empty order pad.

## Scene 17: Its own protection
*Source: How to fix it*

**Headline:** Let the code ==check the reply==

**Say:** Your code knows whether an order was placed, so it can stop a reply that says "ordered" when there isn't one.

**Show:** [map] The reply on the road, the barrier down, the customer behind it.

## Scene 18: Keep it as a test
*Source: How to fix it*

**Headline:** Keep it ==as a test==

**Say:** Now keep the conversation as a test, with three teas as the expected outcome. And run the whole suite, because a new tool can change how the model uses the others.

**Show:** [wood] A case card goes into the red card box; the loop beside it.

## Scene 19: The answer
*Source: Recap*

**Headline:** Find the first ==wrong step==

**Say:** So where did your agent go wrong? Follow the trace back to the first wrong step, and ask why it was taken before you fix anything.

**Show:** [paper] The trail of footprints with the red footprint in the middle, ringed; strip `why?`.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==many runs at once==

**Say:** Next, you'll watch many runs at once.

**Show:** [night] End card, with the red footprint.
