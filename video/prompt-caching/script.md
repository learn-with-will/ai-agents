---
lesson: prompt-caching
number: "19.2"
title: "Prompt caching"
style: paper
topic: "Prompt caching"
question: "Why pay to read the same text twice?"
motif: "red bookmark"
next: { number: "19.3", title: "Cost levers" }
url: https://learn-with-will.github.io/ai-agents/lesson/prompt-caching
---

# Script: Prompt caching

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red bookmark is the motif: up to here, the text has been read already. Green = from the cache, red = read again.

---

## Scene 1: The question
*Source: Why you need it*

**Headline:** Why pay to read the ==same text twice?==

**Say:** Why pay to read the same text twice? With prompt caching, the provider reuses work it has already done, at a lower price.

**Show:** [paper] The question. On the right an open book with the red bookmark.

## Scene 2: Every step
*Source: Why you need it*

**Headline:** Every step ==sends it all again==

**Say:** Every step of the café's assistant sends the instructions, the tools and the whole conversation again. You can't avoid that, because the model keeps nothing.

**Show:** [café street set] A stack of three bars goes to the blue head.

## Scene 3: The provider can
*Source: Why you need it*

**Headline:** The provider ==can reuse it==

**Say:** But the provider has just processed most of that text for the request before, so it doesn't have to do the work twice.

**Show:** [night] Two stacks side by side, nearly the same; the red bookmark at the same height.

## Scene 4: From the start
*Source: How it works*

**Headline:** It compares ==from the start==

**Say:** To find what it can reuse, the cache compares a new request with the earlier ones, from the start.

**Show:** [wood] Two stacks; the magnifier moves down along them.

## Scene 5: The first difference
*Source: How it works*

**Headline:** Same start: ==from the cache==

**Say:** As long as the beginning is exactly the same, it comes from the cache. At the first difference, normal processing begins, and everything after it counts in full.

**Show:** [paper] One stack: green bars, the bookmark, red bars.

## Scene 6: Made for agents
*Source: How it works*

**Headline:** Each request ==begins with the last==

**Say:** That suits an agent, because each of its requests begins with the previous one, so most of it can be reused.

**Show:** [blueprint] Three stacks growing; the part they share is green.

## Scene 7: By itself, or marked
*Source: At each provider*

**Headline:** By itself, ==or marked by you==

**Say:** Some providers do this by themselves, and with others you mark the point up to which the text should be reused.

**Show:** [map] Two servers: one with a gear, one with a hand and the bookmark.

## Scene 8: Too short
*Source: At each provider*

**Headline:** Too short? ==No message.==

**Say:** There's a minimum length as well. A request that's shorter than that isn't cached, and you don't get a message about it.

**Show:** [dark] A short stack below a dashed line; an empty bubble.

## Scene 9: It expires
*Source: At each provider*

**Headline:** Entries ==disappear==

**Say:** And the entries disappear after a while, so don't expect to save anything on requests that are hours apart.

**Show:** [wood] The clock; the green stack fades.

## Scene 10: First time
*Source: Try it*

**Headline:** First time: ==5.7 seconds==

**Say:** You can see the effect for free on your own computer, in time instead of money. We sent a long text to a local model, and it took five point seven seconds.

**Show:** [paper] The laptop with the blue head; the stopwatch; 5.7 s.

## Scene 11: Same beginning
*Source: Try it*

**Headline:** Same beginning: ==2.0 seconds==

**Say:** When we sent a request with the same beginning again, it only took two seconds, so about a third of the time.

**Show:** [night] Two bars: 5.7 s and 2.0 s.

## Scene 12: One line at the top
*Source: Try it*

**Headline:** One new line, ==5.9 seconds==

**Say:** Then we added one line at the top, with the time on it. Now everything after it had to be read again, and that took five point nine seconds.

**Show:** [wood] The stack with a red line on top, everything below turns red; 5.9 s.

## Scene 13: What breaks it
*Source: What breaks the cache*

**Headline:** The time ==breaks the cache==

**Say:** So anything that changes near the start breaks the cache. The time does that, and so does a customer's name at the top of the instructions.

**Show:** [paper] The instructions card with two marked lines, the time and the name.

## Scene 14: Tools and model
*Source: What breaks the cache*

**Headline:** Other tools ==break it too==

**Say:** A different list of tools breaks it too, or the same tools in another order, or a different model.

**Show:** [blueprint] Two rows of tools in another order; two heads of different colours.

## Scene 15: The right order
*Source: What breaks the cache*

**Headline:** What never changes ==goes first==

**Say:** That's why you put the parts that never change first: tools, instructions and documents. Whatever changes goes to the end.

**Show:** [wood] A stack: tools, instructions, documents, bookmark, conversation.

## Scene 16: The time goes last
*Source: What breaks the cache*

**Headline:** Need the time? ==Put it last.==

**Say:** If the model needs to know the time, add it to the latest message, where nothing comes after it.

**Show:** [night] The stack; the clock moves from the top to the bottom.

## Scene 17: Check the reply
*Source: Common mistakes*

**Headline:** Don't assume it. ==Check.==

**Say:** You might think it works once you've set it up. Better check, because each reply tells you how many of its tokens came from the cache.

**Show:** [paper] A reply card with the line `cached tokens`; the magnifier.

## Scene 18: Zero
*Source: Seeing it work*

**Headline:** Zero? ==Look at the start.==

**Say:** If your second request reports zero cached tokens, look for something that changes at the start.

**Show:** [dark] A big 0; the stack with its top bar marked.

## Scene 19: The answer
*Source: Recap*

**Headline:** Keep ==the start unchanged==

**Say:** So why pay to read the same text twice? Keep the start of your requests unchanged, and that part costs a small part of the normal price.

**Show:** [paper] The open book with the red bookmark; strips `same start` and `changes last`.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==other ways to save==

**Say:** Next, you'll look at other ways to lower the cost.

**Show:** [night] End card, with the red bookmark.
