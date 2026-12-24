---
lesson: loop-limits
number: "5.3"
title: "Loop limits"
style: paper
topic: "Loop limits"
question: "What stops an agent that won't stop?"
motif: "red stop sign"
next: { number: "5.4", title: "Agent runners" }
url: https://learn-with-will.github.io/ai-agents/lesson/loop-limits
---

# Script: Loop limits

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, the red loop is the agent loop from 5.1. The red stop sign is the motif: your
own limit. What single providers offer (reply caps, a beta feature) stays in the lesson, because it goes out of date.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** What stops an agent ==that won't stop?==

**Say:** What stops an agent that won't stop? You do, by giving it loop limits.

**Show:** [paper] The question. On the right the red stop sign.

## Scene 2: Anything with scones
*Source: Why you need it*

**Headline:** Is there anything ==with scones?==

**Say:** A customer asks the café whether there's anything with scones. They're sold out, so a good run checks the stock once and says so.

**Show:** [café street set] The café; a customer with the bubble; the empty plate; strip `sold out`.

## Scene 3: The confused run
*Source: Why you need it*

**Headline:** A confused one ==checks again==

**Say:** A confused one checks again, and again, hoping for a different answer. Each check is another request, and the customer is waiting.

**Show:** [dark] The model; empty plates arrive one after another; a clock turns beside the customer.

## Scene 4: The model decides
*Source: Why you need it*

**Headline:** It runs ==as long as it wants==

**Say:** That can happen because the model decides whether to call another tool. So the loop runs for as long as the model wants.

**Show:** [paper] The model beside the red loop, which keeps turning; strip `as long as it wants`.

## Scene 5: Three limits
*Source: Three limits*

**Headline:** Limit steps, ==time and tokens==

**Say:** Unless you set limits. This lesson uses three of them, on the steps, the time and the tokens of every run.

**Show:** [night] Three red stop signs drop in on their words, above `steps`, `time`, `tokens`.

## Scene 6: Steps
*Source: Three limits*

**Headline:** Steps ==are requests==

**Say:** Steps are the number of requests. That limit catches an agent that keeps on calling tools, like the one asking about the scones.

**Show:** [wood] A row of blue `call` cards fills up to a stop sign; the next one is a dashed place.

## Scene 7: Time
*Source: Three limits*

**Headline:** The clock ==includes your tools==

**Say:** Time counts from the start of the run, and it includes the time your tools take. So it also catches slow tools, and a customer kept waiting.

**Show:** [paper] A stopwatch; a bar grows with model parts and tool parts, up to a small stop sign.

## Scene 8: Tokens
*Source: Three limits*

**Headline:** Tokens ==are the bill==

**Say:** And tokens are what a hosted provider bills. Added up over the whole run, they tell you when it's getting expensive.

**Show:** [dark] Coins stack up turn by turn; a red line above the stack; strip `the whole run`.

## Scene 9: Choosing numbers
*Source: Three limits*

**Headline:** The job ==sets the numbers==

**Say:** No provider tells you what the numbers should be, so take them from the job. A café order needs a few steps and several seconds.

**Show:** [map] A server with a dash for a number; then an order ticket with `a few steps`, `several seconds`.

## Scene 10: Ten steps and a minute
*Source: Three limits*

**Headline:** Ten steps ==and a minute==

**Say:** For that, ten steps and a minute are generous. With a slow model on your own computer, allow more time.

**Show:** [paper] The figure 10 with note `steps`, a stopwatch with note `a minute`; then a laptop with the model, strip `more time`.

## Scene 11: Not too tight
*Source: Common mistakes*

**Headline:** Too tight, ==and orders fail==

**Say:** You can also set them so tight that normal orders fail, so look at a few real runs first.

**Show:** [blueprint] Three run bars of different lengths; a stop line cuts the longest one; then the line moves out past all three.

## Scene 12: Before every request
*Source: The limits in code*

**Headline:** Check ==before every request==

**Say:** In the loop, your code checks the limits before every request, and once one of them is reached, it stops.

**Show:** [wood] The red loop with a barrier on its path; a clipboard with steps, time and tokens; the stop sign drops.

## Scene 13: Not every ending is an answer
*Source: The limits in code; Common mistakes*

**Headline:** Not every ending ==is an answer==

**Say:** You might think that any other ending is a success. But a reply that was cut off or refused isn't an answer, so it shouldn't go to the customer.

**Show:** [half dark, half paper] Left strip `it ended, so it worked?` struck through; right three slips `cut off`, `refused` crossed, `answer` ticked.

## Scene 14: What the customer sees
*Source: What the customer sees*

**Headline:** An error message ==leaves them stuck==

**Say:** So what does the customer get when there's no answer to show? An error message or an empty line would leave them stuck.

**Show:** [night] A phone with `Error`, a phone with an empty line; the customer with a question mark.

## Scene 15: Handing over
*Source: What the customer sees; The limits in code*

**Headline:** Hand over ==to a person==

**Say:** The café says sorry, and that a member of staff will help. For the staff, it prints a line that says which limit it was.

**Show:** [paper] The staff member with the bubble; a printer puts out `step limit`.

## Scene 16: Other programs
*Source: What the customer sees*

**Headline:** Decide ==before it happens==

**Say:** Other programs may do something else. A research agent could return what it has found so far, for example. Just decide before it happens.

**Show:** [map] A folder of pages, half filled, with note `found so far`; strip `decide first`.

## Scene 17: Provider limits
*Source: Limits the provider offers*

**Headline:** Only your loop ==sees the whole run==

**Say:** Some providers can limit a run from their side, too. But your loop is the only place that sees all of it, so keep your own limits.

**Show:** [blueprint] A server with an eye on one step; the laptop with an eye over the whole row of steps.

## Scene 18: The answer
*Source: Recap*

**Headline:** Your limits stop it, ==people take over==

**Say:** So what stops an agent that won't stop? Your limits on steps, time and tokens do, and then a person takes over.

**Show:** [paper] The red stop sign in the middle; `steps`, `time`, `tokens` on their words; the staff member at the right.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==agent runners==

**Say:** Next, lesson 5.4 looks at packages that write the loop for you.

**Show:** [night] End card, with the red stop sign.
