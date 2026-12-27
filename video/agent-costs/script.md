---
lesson: agent-costs
number: "19.1"
title: "Agent costs"
style: paper
topic: "Agent costs"
question: "Why is your agent's bill so high?"
motif: "red wallet"
next: { number: "19.2", title: "Prompt caching" }
url: https://learn-with-will.github.io/ai-agents/lesson/agent-costs
---

# Script: Agent costs

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red wallet is the motif. Blue = tokens read, red = tokens written. The red suitcase = what the model reads in one request (8.1).

---

## Scene 1: The question
*Source: Why you need it*

**Headline:** Why is your agent's ==bill so high?==

**Say:** Why is your agent's bill so high? Agent costs grow with every step, and they grow faster than the number of steps.

**Show:** [paper] The question. On the right the red wallet with notes and coins.

## Scene 2: The bill
*Source: Why you need it*

**Headline:** Where does ==the money go?==

**Say:** After a month of chat orders, the café's bill for the model is higher than expected. Every order is just a few requests, so where does the money go?

**Show:** [café street set] The bill; three small request cards.

## Scene 3: By the token
*Source: What you pay for*

**Headline:** Reading costs less ==than writing==

**Say:** Hosted providers charge by the token. They have one price for what the model reads, and a higher one for what it writes.

**Show:** [paper] Two price tags with coins: a low stack for read, a high one for written.

## Scene 4: Reasoning
*Source: What you pay for*

**Headline:** Reasoning counts ==as written==

**Say:** And if the model reasons before it answers, that counts as written too, so you pay the higher price for it.

**Show:** [night] The red thought cloud; a thread to the high stack.

## Scene 5: The first request
*Source: Why the cost grows faster than the steps*

**Headline:** The first request ==is small==

**Say:** Now look at what gets read. The first request holds the instructions, the tools and the customer's message.

**Show:** [wood] The open suitcase with three bars in it.

## Scene 6: The second request
*Source: Why the cost grows faster than the steps*

**Headline:** The second one ==holds it all again==

**Say:** The second one holds all of that again, plus the first tool call and its result. And the tenth holds everything from the first nine.

**Show:** [blueprint] Three stacks of bars: 1, 2 and 10, each taller.

## Scene 7: Every step pays
*Source: Why you need it*

**Headline:** Every step sends ==everything again==

**Say:** So every step sends the whole conversation again, and every time you pay for reading it.

**Show:** [dark] The conversation going round the red loop; coins drop beside it.

## Scene 8: An example
*Source: Why the cost grows faster than the steps*

**Headline:** 3,000 to start, ==500 more each step==

**Say:** Take some example numbers. You start with three thousand tokens, and each step adds another five hundred.

**Show:** [blueprint] A block 3,000, then small blocks of 500 stacked on it.

## Scene 9: One and three
*Source: Why the cost grows faster than the steps*

**Headline:** Three steps: ==10,500 tokens==

**Say:** A single step reads three thousand tokens, and three steps together already read ten thousand five hundred.

**Show:** [paper] Two bars: 3,000 and 10,500.

## Scene 10: Ten and thirty
*Source: Why the cost grows faster than the steps*

**Headline:** Thirty steps: ==307,500==

**Say:** With ten steps, you're at fifty-two thousand five hundred. With thirty, it's three hundred and seven thousand five hundred.

**Show:** [night] The bars again, with 52,500 and a very long one for 307,500.

## Scene 11: Tenfold
*Source: Why the cost grows faster than the steps*

**Headline:** 10 times the steps, ==26 times the cost==

**Say:** So from three steps to thirty, the number of steps grows tenfold, while the cost grows about twenty-six times.

**Show:** [wood] Two score cards: 10 times and 26 times.

## Scene 12: Reuse
*Source: Why the cost grows faster than the steps*

**Headline:** The repeated part ==can be cheaper==

**Say:** Some of that can be saved, because providers can reuse the part that repeats for a much lower price. The next lesson shows how.

**Show:** [paper] A request with its repeated part marked; the price tag drops.

## Scene 13: One request
*Source: The number to watch*

**Headline:** One request ==tells you little==

**Say:** So which number should you watch? The price of one request tells you little, because an order takes several of them.

**Show:** [blueprint] A magnifier over one small request card.

## Scene 14: A finished task
*Source: The number to watch*

**Headline:** Count ==a finished task==

**Say:** Look at the cost of a finished task instead. Take everything you spent on orders, and divide it by the orders that were completed.

**Show:** [dark] The wallet over a line, order pads with ticks under it.

## Scene 15: The lowest price
*Source: The number to watch*

**Headline:** Lowest price, ==lowest cost?==

**Say:** You might think that the model with the lowest price per token is the cheapest. It is, if it finishes the same tasks with about as many tokens.

**Show:** [paper] Two heads with price tags, a low and a high one.

## Scene 16: When cheap is expensive
*Source: The number to watch*

**Headline:** Cheap can ==cost more==

**Say:** But one that needs twice as many steps, or fails and has to start again, can cost more per order than an expensive one.

**Show:** [wood] The scales: many small coins against a few.

## Scene 17: Measure both
*Source: The number to watch*

**Headline:** Measure ==on your own tasks==

**Say:** You can only find out by measuring both on your own tasks. Your traces hold the tokens, and your evals tell you which tasks succeeded.

**Show:** [night] The receipt and the test tube, threads to a card `cost per finished task`.

## Scene 18: Dated prices
*Source: Common mistakes; Recap*

**Headline:** Write down ==the date==

**Say:** And because prices change, keep them all in one place, together with the date you checked them.

**Show:** [blueprint] A price list with the line `checked on`.

## Scene 19: The answer
*Source: Recap*

**Headline:** Every step ==reads it all again==

**Say:** So why is your agent's bill so high? Every step reads the whole conversation again, so watch what a finished task costs you.

**Show:** [paper] The red wallet in the middle; strips `every step reads it all` and `cost per finished task`.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==the repeated part==

**Say:** Next, you'll make the repeated part cheaper.

**Show:** [night] End card, with the red wallet.
