---
lesson: model-requests
number: "2.2"
title: "Model requests"
style: paper
topic: "Model requests"
question: "What goes into a request to a model?"
motif: "red envelope"
next: { number: "2.3", title: "Conversations" }
url: https://learn-with-will.github.io/ai-agents/lesson/model-requests
---

# Script: Model requests

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop. The red envelope is the request, and the motif.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** What goes into ==a request to a model?==

**Say:** What goes into a request to a model? Once you can read one of these model requests, the others look familiar.

**Show:** [paper] The question. On the right the red envelope.

## Scene 2: A sign for the counter
*Source: Why you need it*

**Headline:** A sign for ==the counter==

**Say:** The café's owner wants a sign for the counter, saying that today's special is a pumpkin scone. That's one request to a model, and one reply.

**Show:** [café street set] The café; the owner's photo; a blank sign, then its text; the model with the red envelope.

## Scene 3: Again and again
*Source: Why you need it*

**Headline:** The assistant sends ==many of these==

**Say:** The order assistant you'll build later sends requests like this one again and again, so it helps to know what goes in and comes back.

**Show:** [dark] Laptop left, model right; red envelopes stream across; below, a thread comes back.

## Scene 4: The model's name
*Source: The request*

**Headline:** First, ==the model's name==

**Say:** You put three things in. The first is the name of the model you want to answer.

**Show:** [paper] The open red envelope; card one `model` with the blue head, strip `who answers`.

## Scene 5: Instructions
*Source: The request*

**Headline:** Then ==your instructions==

**Say:** Then come your instructions. Here they say, you write short, friendly signs for a café counter. They apply to the whole conversation, and they're often called the system prompt.

**Show:** [blueprint] A sheet headed `instructions` with the sentence; slip `system prompt`; a green bracket over three small bubbles, note `the whole conversation`.

## Scene 6: The message
*Source: The request*

**Headline:** And ==the user's message==

**Say:** And the third is the user's message, so here that's the pumpkin scone, and a request to write the sign.

**Show:** [wood] Cards `model` and `instructions` already there; a bubble `Today's special is a pumpkin scone. Write the sign.` joins them; a thread into the red envelope.

## Scene 7: Different names
*Source: Why you need it; The request*

**Headline:** Same things, ==different names==

**Say:** Every provider has its own names for these, but they ask for much the same information.

**Show:** [paper] Three rows: `Gemini`, `OpenAI`, `Claude`, each with its own field names for instructions and message.

## Scene 8: A list comes back
*Source: The reply*

**Headline:** The reply is ==a list of items==

**Say:** What comes back is a list, and the text is only one of the items in it. The model's reasoning can be there too, or a request to run a tool.

**Show:** [night] An envelope opens; three cards arrive: `text`, `reasoning`, `tool request`.

## Scene 9: The first item
*Source: The reply; Common mistakes*

**Headline:** The first item ==may be reasoning==

**Say:** That's why code that takes the first item as the answer breaks. The first one may be reasoning.

**Show:** [paper] The list as a column, `reasoning` on top and `text` below; a thread from the laptop to the first card, red cross.

## Scene 10: Find the text
*Source: The reply*

**Headline:** Let the package ==find the text==

**Say:** Gemini's and OpenAI's packages have a shortcut that finds the text for you. With Claude's, you keep the blocks whose type is text.

**Show:** [blueprint] The three cards with a magnifier over `text`; the other two fade; slips `Gemini, OpenAI: a shortcut`, `Claude: keep the text blocks`.

## Scene 11: How it ended
*Source: Why the model stopped*

**Headline:** Finished, or ==cut off?==

**Say:** Every reply also says how it ended. Either the model finished its answer, or it was cut off because it hit the cap on length.

**Show:** [half paper, half dark] Left: the finished sign, green strip `finished`. Right: the sign torn off half way, red strip `cut off`.

## Scene 12: Half an answer
*Source: Why the model stopped; Common mistakes*

**Headline:** Half an answer ==can look complete==

**Say:** Half an answer can look complete at first glance, so check how the reply ended before you use it.

**Show:** [wood] A sheet that ends in the middle; a magnifier moves to its last line; red strip `check first`.

## Scene 13: A local model
*Source: Why the model stopped*

**Headline:** A local model ==may not say==

**Say:** A local model may not report it at all. When we capped ours at twenty tokens, the reply came back completed but empty, so check for empty text too.

**Show:** [dark] A laptop with the model; an empty bubble; green strip `completed`, then red strip `but empty`.

## Scene 14: Token counts
*Source: The request (Token); Tokens used*

**Headline:** Tokens read, ==tokens written==

**Say:** You also get a count of tokens, the small pieces of text that models read and write, with one number for each.

**Show:** [paper] A sentence in pieces; two trays, `read` and `written`, filling up.

## Scene 15: A real run
*Source: Try it*

**Headline:** 382 tokens ==for one small sign==

**Say:** For our sign, a small local model wrote three hundred and eighty-two tokens, and the sign itself has about fifteen words.

**Show:** [wood] The finished sign with note `about 15 words`; the figure 382 counts up beside it.

## Scene 16: Reasoning counts
*Source: Tokens used; Try it*

**Headline:** You pay for ==thinking you can't see==

**Say:** Most of that was reasoning. It counts even when you can't see it, and on their paid plans, hosted providers bill for both numbers.

**Show:** [night] One long bar: a big part `reasoning`, a short end `the sign`; coins under it.

## Scene 17: Cinnamon
*Source: Try it*

**Headline:** Nobody ==mentioned cinnamon==

**Say:** The sign also promised cinnamon, which nobody had mentioned. Chapter 3 shows how clearer instructions prevent that.

**Show:** [paper] The sign large, `cinnamon` ringed in red; strip `nobody said that`.

## Scene 18: The cap isn't a request
*Source: Common mistakes*

**Headline:** A cap cuts, ==it doesn't shorten==

**Say:** If you want a shorter sign, you might think of lowering the cap. But that only cuts the text off, so ask for one short sentence in your message.

**Show:** [half dark, half paper] Left: scissors through the sign, red strip `the cap`. Right: bubble `One short sentence, please.`, green strip `ask for it`.

## Scene 19: The answer
*Source: Recap*

**Headline:** A name, instructions ==and a message==

**Say:** So what goes into a request to a model? A model name, your instructions and the user's message. And when the reply comes back, check that it's finished.

**Show:** [paper] The three cards go into the red envelope; then a reply sheet with a green tick.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==conversations==

**Say:** Next, lesson 2.3 turns this one request into a conversation.

**Show:** [night] End card, with the red envelope.
