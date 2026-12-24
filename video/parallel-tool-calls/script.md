---
lesson: parallel-tool-calls
number: "5.2"
title: "Parallel tool calls"
style: paper
topic: "Parallel tool calls"
question: "Can an agent use two tools at once?"
motif: "red wrenches"
next: { number: "5.3", title: "Loop limits" }
url: https://learn-with-will.github.io/ai-agents/lesson/parallel-tool-calls
---

# Script: Parallel tool calls

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop. Two red wrenches, crossed, are the motif: two tools at
once. A tool call is a blue card, a tool result a green one. The provider whose docs give the warning in scene 16 is
named in the lesson.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** Can an agent use ==two tools at once?==

**Say:** Can an agent use two tools at once? Let's see what happens with parallel tool calls.

**Show:** [paper] The question. On the right the two red wrenches, crossed.

## Scene 2: One reply, two checks
*Source: Why you need it*

**Headline:** One order, ==two stock checks==

**Say:** Take that order for two lattes and a scone again. The model wants to check the stock of both, and it may ask for both in the same reply.

**Show:** [café street set] The café; a customer with the bubble; two blue cards arrive, `latte?` and `scone?`.

## Scene 3: Parallel tool calls
*Source: Why you need it (definition)*

**Headline:** Several calls ==in one reply==

**Say:** Those are parallel tool calls, several calls in one reply. They save you a whole request, because both results go back together.

**Show:** [paper] One reply with two blue cards; two green cards go back on one thread; strip `one request saved`.

## Scene 4: Only a list
*Source: Which calls can run together; Why you need it*

**Headline:** The model ==only lists them==

**Say:** But all the model does is list the calls. How they run is up to you, so should you run them at the same time?

**Show:** [night] Left the model with a list; right the laptop with a question mark; strip `up to you`.

## Scene 5: Reading is fine
*Source: Which calls can run together (table)*

**Headline:** Reading? ==Together is fine==

**Say:** That depends on what each tool does. The ones that read the menu or check the stock change nothing, so they can run side by side.

**Show:** [wood] Two cards `menu` and `stock` side by side, an eye above each; a green tick; strip `side by side`.

## Scene 6: Ordering changes things
*Source: Which calls can run together*

**Headline:** Twelve croissants, ==two orders for ten==

**Say:** Placing an order does change the stock. Say there are twelve croissants left, and two orders for ten of them run at the same moment.

**Show:** [paper] A tray of 12 croissants; two order tickets `10` arrive left and right.

## Scene 7: Both take ten
*Source: Which calls can run together; Common mistakes*

**Headline:** Both see twelve, ==both take ten==

**Say:** Each of them could look, see twelve and take ten, and now the café has sold more croissants than it had.

**Show:** [dark] Two tickets, each with an eye and the number 12, then `-10` each; strip `not enough`.

## Scene 8: One after the other
*Source: Which calls can run together*

**Headline:** Take turns, ==and the second sees==

**Say:** When they run one after the other, the second order sees what the first one left.

**Show:** [paper] First ticket takes its ten; two croissants stay on the tray; then the second ticket with an eye.

## Scene 9: The café's rule
*Source: Running them*

**Headline:** One change, ==and they queue==

**Say:** So the café's rule is a cautious one. If every call in the reply only reads, they run together. If any of them changes data, they all take turns.

**Show:** [blueprint] Two lanes: `only reads` with cards side by side, `changes data` with cards in a queue.

## Scene 10: When you'll notice
*Source: Running them*

**Headline:** It pays off ==when tools wait==

**Say:** With tools as quick as these you won't notice the difference. You will once each one has to wait for a database or a web service.

**Show:** [map] Left a stopwatch and note `quick`; right a database and a globe, each with a clock.

## Scene 11: Failed calls
*Source: Calls that fail; Common mistakes*

**Headline:** A failed call ==needs a result==

**Say:** Now, what if one of them fails? You might think you can leave it out, but every call needs a result, and that includes the ones that went wrong.

**Show:** [half dark, half paper] Left a failed blue card, strip `leave it out?` struck through; right the card tied to a green result.

## Scene 12: Catch the error
*Source: Calls that fail*

**Headline:** Send ==the error== back

**Say:** Without it the next request is incomplete, and a provider may reject it. So catch the error, and send its text back as the result.

**Show:** [paper] A request with a dashed gap, a barrier; then the error text on a green card fills the gap.

## Scene 13: Skipped calls
*Source: Calls that fail*

**Headline:** Skipped one? ==Say so==

**Say:** It's the same when you decide not to run a call. Send a result that says so, and the model can try something else or tell the customer.

**Show:** [wood] A blue card with a dashed wrench; a green card `not run`; two slips: `try something else`, `tell the customer`.

## Scene 14: Write it clearly
*Source: Try it; Calls that fail*

**Headline:** A raw error ==doesn't help==

**Say:** Word it with care, though. A raw Python error tells the model that something failed, and nothing useful about how to fix it.

**Show:** [night] A terminal with `TypeError`; the model with a question mark; strip `how to fix it?`.

## Scene 15: Match by id
*Source: Common mistakes; Try it*

**Headline:** Match them ==by id==

**Say:** Each result carries the id of its call. Use that to match them up, and don't rely on their position alone.

**Show:** [paper] Blue cards a, b, c left, green cards c, a, b right; three threads join the pairs.

## Scene 16: One message
*Source: Common mistakes*

**Headline:** Everything goes back ==in one message==

**Say:** And send them all in one message. One provider's docs warn that splitting them up teaches the model to stop making parallel calls.

**Show:** [blueprint] Three green cards in one envelope with a tick; below, three envelopes with a cross.

## Scene 17: The answer
*Source: Recap*

**Headline:** Yes, ==if they only read==

**Say:** So can an agent use two tools at once? Yes, as long as they only read. If one of them changes data, take turns, and give every call its result.

**Show:** [paper] The two red wrenches; `only read` side by side, `changes data` one at a time; strip `a result for each`.

## Scene 18: Next
*Source: closing line; front matter next*

**Headline:** Next: ==loop limits==

**Say:** Next, lesson 5.3 puts limits on the loop.

**Show:** [night] End card, with the red wrenches.
