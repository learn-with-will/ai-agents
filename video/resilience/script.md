---
lesson: resilience
number: "20.4"
title: "Resilience"
style: paper
topic: "Resilience"
question: "What if the model fails at lunchtime?"
motif: "red umbrella"
next: { number: "20.5", title: "Sessions and state" }
url: https://learn-with-will.github.io/ai-agents/lesson/resilience
---

# Script: Resilience

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red umbrella is the motif: being ready before the rain starts. Blue head = the first model, green head = the backup, slate jumper = the customer.

---

## Scene 1: The question
*Source: Why you need it*

**Headline:** What if the model ==fails at lunchtime?==

**Say:** What if the model fails at lunchtime? You can prepare for that, and resilience is the word for an agent that keeps working when something around it breaks.

**Show:** [paper] The question. On the right the red umbrella with rain.

## Scene 2: Twelve orders
*Source: Why you need it*

**Headline:** Twelve orders, ==all at once==

**Say:** Twelve customers order between twelve and quarter past, and each order sends several requests.

**Show:** [café street set] Order tickets arrive in rows.

## Scene 3: Three troubles
*Source: Why you need it*

**Headline:** Overloaded, limited, ==disconnected==

**Say:** In that rush, the provider answers "overloaded", the café reaches its own limit, and a lost connection makes the program repeat an order.

**Show:** [dark] Three clippings land one after another.

## Scene 4: Fail in a controlled way
*Source: Why you need it*

**Headline:** Keep working, ==or fail cleanly==

**Say:** The agent should keep working where it can, and where it can't, it should fail in a controlled way.

**Show:** [night] The umbrella over the blue head.

## Scene 5: A long wait
*Source: Time limits and retries*

**Headline:** Ten minutes ==for a latte?==

**Say:** Start with the time limit. Some packages wait up to ten minutes before they give up, and a customer won't wait that long for a latte.

**Show:** [paper] The stopwatch, a long bar `10 minutes`; the customer.

## Scene 6: Your own limit
*Source: Time limits and retries*

**Headline:** Set the limit ==yourself==

**Say:** So when you create the client, set your own time limit and the number of retries.

**Show:** [blueprint] A card with two values: 30 seconds, 3 retries.

## Scene 7: No second loop
*Source: Time limits and retries*

**Headline:** Two retry loops ==multiply==

**Say:** Just don't write another loop around it that tries again. The package already does that, and two such loops multiply the attempts.

**Show:** [wood] Two loops, one in the other; dots pile up.

## Scene 8: Too many at once
*Source: Limit your own requests*

**Headline:** Twelve agents, ==one moment==

**Say:** You can also cause the trouble yourself, if twelve agents all send a request at the same moment.

**Show:** [night] Twelve heads, all threads into one server.

## Scene 9: A semaphore
*Source: Limit your own requests*

**Headline:** A semaphore ==lets a few through==

**Say:** A semaphore helps with that. It lets a fixed number of requests through and makes the others wait a moment.

**Show:** [blueprint] The barrier; four pass, the rest wait.

## Scene 10: A backup
*Source: Another model as a backup*

**Headline:** No answer? ==Use the fallback.==

**Say:** And if the model still doesn't answer, another one can take over. That second choice is called a fallback.

**Show:** [paper] The blue head goes grey, the green head steps in.

## Scene 11: Same interface
*Source: Another model as a backup*

**Headline:** A backup ==behind the same plug==

**Say:** It's easy to add here, because all our models share the same interface, so the backup is just another model behind it.

**Show:** [wood] One socket, two heads with the same plug.

## Scene 12: Our own mistake
*Source: Another model as a backup*

**Headline:** A wrong key ==fails everywhere==

**Say:** It won't fix our own mistakes, though. With a wrong key or a bad request, the program raises the error at once.

**Show:** [dark] The key with a red cross; the stop sign.

## Scene 13: Not halfway
*Source: Another model as a backup*

**Headline:** No switch ==in mid-conversation==

**Say:** And once a conversation has started, it stays with its model, because it can't move to another provider halfway.

**Show:** [map] The conversation as a line; the switch only at the start.

## Scene 14: Test it first
*Source: Another model as a backup*

**Headline:** Test the backup ==before you need it==

**Say:** Do test your backup before you need it, or your worst day becomes the first test.

**Show:** [night] The green head and the test tube.

## Scene 15: Our test
*Source: Try it*

**Headline:** The backup ==took the order==

**Say:** We tried it with a first model that doesn't exist. The program gave up on it, the backup took an order for two teas, and the customer noticed only a delay.

**Show:** [paper] The receipt: gave up, stock, order; the tea.

## Scene 16: Ordered twice
*Source: Orders that run twice*

**Headline:** The same order, ==paid twice==

**Say:** Then there's the lost connection. A step may run again after it, and if that step is an order, the customer pays twice.

**Show:** [dark] Two identical tickets, two price tags.

## Scene 17: Remember the call
*Source: Orders that run twice*

**Headline:** Same id, ==same result==

**Say:** But every tool call has an ID. If you remember the result for each one, a repeated call gets the old result and does nothing new.

**Show:** [blueprint] The call card, the notebook with id and result.

## Scene 18: Nothing works
*Source: Another model as a backup*

**Headline:** Nothing works? ==Say what to do.==

**Say:** And if no model answers at all, tell the customer what to do, for example to order at the counter.

**Show:** [café street set] The phone with the message; the customer.

## Scene 19: The answer
*Source: Recap*

**Headline:** Limits, a backup, ==safe repeats==

**Say:** So what if the model fails at lunchtime? Your time limit ends the wait, a tested backup can take over, and a repeated call doesn't order again.

**Show:** [paper] The red umbrella in the middle; three strips.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==pick up again==

**Say:** Next, you'll let an agent continue after an interruption.

**Show:** [night] End card, with the red umbrella.
