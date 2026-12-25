---
lesson: context-window
number: "8.1"
title: "The context window"
style: paper
topic: "The context window"
question: "How much can a model read at once?"
motif: "red suitcase"
next: { number: "8.2", title: "Long contexts" }
url: https://learn-with-will.github.io/ai-agents/lesson/context-window
---

# Script: The context window

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red suitcase is the motif: the context window, which holds only so much. Blue bar = tool call, green bar = result, slate bar = anything else (from 5.1). Names no model and no window size, because the lesson's table is dated.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** How much can a model ==read at once?==

**Say:** How much can a model read at once? The limit is called the context window.

**Show:** [paper] The question. On the right the red suitcase.

## Scene 2: Five messages, many requests
*Source: Why you need it*

**Headline:** Five messages, ==over ten requests==

**Say:** Think of the order assistant we built for the café. It answered five customer messages, and that took more than ten requests to the model.

**Show:** [café street set] Five chat bubbles on the left; the model on the right; strips `5 messages`, then `10+ requests`.

## Scene 3: Everything, every time
*Source: Why you need it*

**Headline:** Everything goes ==every time==

**Say:** Every one of those requests carried everything that came before it, so the model read the conversation again from the top each time.

**Show:** [wood] Three requests as growing stacks of bars, arriving one after another; the thread to the model.

## Scene 4: Open all day
*Source: Why you need it*

**Headline:** Now leave it ==open all day==

**Say:** That's fine for five messages. But now the café wants the assistant on a tablet at the counter, open all day, and at some point the conversation won't fit.

**Show:** [paper] The tablet with a chat; a clock; strip `won't fit`.

## Scene 5: The window
*Source: Why you need it (definition)*

**Headline:** The most ==one request can hold==

**Say:** That's because of the context window, the most a model can handle in one request. It's counted in tokens, the pieces text gets split into.

**Show:** [night] The open suitcase, empty; slip `context window`; a sentence cut into token pieces.

## Scene 6: Like short-term memory
*Source: Why you need it*

**Headline:** It works like ==short-term memory==

**Say:** It works a bit like short-term memory. The model can only use what's in there, plus whatever it learned in training.

**Show:** [paper] The model beside the packed suitcase; a book `training`.

## Scene 7: What stays the same
*Source: What counts*

**Headline:** Instructions and tools ==go in first==

**Say:** So what goes into the window? First your instructions and the tool definitions, and those don't normally grow during a chat.

**Show:** [blueprint] The open suitcase; two bars drop in: instructions, tools; strip `same size`.

## Scene 8: What grows
*Source: What counts*

**Headline:** Everything else ==keeps growing==

**Say:** Everything else does. Each message goes in, and so does each tool call with its result, and sometimes the model's reasoning as well.

**Show:** [blueprint] The same suitcase; message, tool call, result and reasoning bars pile up.

## Scene 9: The reply too
*Source: Why you need it (definition); What counts*

**Headline:** The reply ==needs room too==

**Say:** And you have to leave some room, because the reply counts too. The window covers what the model writes as well as what it reads.

**Show:** [wood] The suitcase nearly full; a dashed place `the reply`, then the reply bar in it.

## Scene 10: Measured
*Source: How fast an agent fills it*

**Headline:** From 707 tokens ==to 1,293==

**Say:** We measured this on the café's assistant. The first request read seven hundred and seven tokens. By the fourth, that was one thousand two hundred and ninety-three.

**Show:** [paper] Four bars growing: 707, 961, 1,133, 1,293.

## Scene 11: Why it grew
*Source: How fast an agent fills it*

**Headline:** Every step ==adds a pair==

**Say:** All that was for a single customer message. Each step adds a tool call and its result, so the next request has more to read.

**Show:** [night] The red loop; a blue and a green card leave it and join a stack.

## Scene 12: Web pages
*Source: How fast an agent fills it*

**Headline:** One page ==can beat a whole chat==

**Say:** An agent that reads web pages fills up much faster, because one page can be longer than that whole café conversation.

**Show:** [map] A short chat stack on the left; a very tall web page on the right.

## Scene 13: Too long
*Source: What happens at the limit*

**Headline:** Usually, ==you get an error==

**Say:** So what happens when it's too much? A hosted model usually turns the request away, with an error that says it's too long.

**Show:** [dark] The packed suitcase stopped at the red barrier; terminal card `prompt is too long`.

## Scene 14: Cut off
*Source: What happens at the limit*

**Headline:** Or the reply ==gets cut off==

**Say:** Sometimes the request fits, but there isn't enough room left for the answer. Then the reply stops partway, so check its status.

**Show:** [paper] A reply sheet cut by scissors in mid-sentence; strip `check the status`.

## Scene 15: The quiet one
*Source: What happens at the limit*

**Headline:** Or the start ==quietly disappears==

**Say:** It's harder to notice on your own computer. There, Ollama can cut off the start of the conversation, instructions included, and you won't see an error.

**Show:** [wood] A stack on a laptop; the top bar `instructions` fades out; strip `no error`.

## Scene 16: A big window
*Source: Common mistakes*

**Headline:** A large window ==still fills up==

**Say:** You might think a large window means you can stop worrying. But long documents can fill that one too, and you pay for the tokens each time.

**Show:** [half dark, half paper] Left a huge suitcase and `plenty of room`, struck out; right documents going in and a coin each time.

## Scene 17: Keep count
*Source: Counting tokens; Common mistakes*

**Headline:** Read the count, ==don't guess it==

**Say:** So it helps to keep count. Every reply tells you how many tokens the model read, and hosted providers can count them before you send anything.

**Show:** [blueprint] A reply card with its token count marked; a scale weighing a request; strip `before you send`.

## Scene 18: The answer
*Source: Recap*

**Headline:** As much as ==its window holds==

**Say:** So how much can a model read at once? Whatever fits in its context window, with the reply included. And an agent adds more to it with every step.

**Show:** [paper] The red suitcase, packed; the reply bar inside; the red loop beside it.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==long contexts==

**Say:** Next, we'll see why a fuller window can mean worse answers, even when everything still fits.

**Show:** [night] End card, with the red suitcase.
