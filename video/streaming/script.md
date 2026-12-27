---
lesson: streaming
number: "19.5"
title: "Streaming"
style: paper
topic: "Streaming"
question: "Why do a few seconds feel so long?"
motif: "red tap"
next: { number: "20.1", title: "Agent platforms" }
url: https://learn-with-will.github.io/ai-agents/lesson/streaming
---

# Script: Streaming

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red tap is the motif: text that comes out drop by drop. Blue head = the model, slate jumper = the customer.

---

## Scene 1: The question
*Source: Why you need it*

**Headline:** Why do a few seconds ==feel so long?==

**Say:** Why do a few seconds feel so long? Because nothing happens while you wait, and streaming changes that.

**Show:** [paper] The question. On the right the red tap with a drop.

## Scene 2: An empty window
*Source: Why you need it*

**Headline:** Nothing, ==until it's all written==

**Say:** A customer asks the café's assistant a question. Then they look at an empty chat window until the whole reply has been written.

**Show:** [café street set] The phone with an empty chat; the customer.

## Scene 3: Piece by piece
*Source: Why you need it*

**Headline:** Streaming: ==piece by piece==

**Say:** With streaming, you receive the reply piece by piece, while the model is still writing it.

**Show:** [night] The tap; words drop out of it one after another.

## Scene 4: Not faster
*Source: Why you need it*

**Headline:** Not faster, ==not cheaper==

**Say:** The reply doesn't finish any sooner, and it costs the same. But the first words appear early, so people can start to read.

**Show:** [paper] Two bars of the same length; the second has words from early on.

## Scene 5: Events
*Source: Events*

**Headline:** One reply ==becomes many events==

**Say:** Your program no longer gets one reply. It gets a series of small events: the reply has started, here's a piece of text, here's another, and now it's finished.

**Show:** [blueprint] Four cards in a row: started, text, text, finished.

## Scene 6: Names differ
*Source: Events*

**Headline:** Other names, ==same idea==

**Say:** Every provider has its own names for these events, but they all work in this way.

**Show:** [wood] Two taps with different labels.

## Scene 7: Our test
*Source: Try it*

**Headline:** First words: ==4.1 seconds==

**Say:** We tried it with a model on our own computer. The first words arrived after four point one seconds, and the reply was finished after five point three.

**Show:** [map] A line of time with two marks, 4.1 s and 5.3 s.

## Scene 8: Thinking first
*Source: Try it*

**Headline:** First ==it thinks==

**Say:** That's a long wait for the first word. It's because this model reasons before it answers, and our program doesn't show the reasoning.

**Show:** [night] The blue head with the thought cloud; the tap is closed.

## Scene 9: Think less
*Source: Try it*

**Headline:** Less thinking, ==earlier words==

**Say:** So the wait for the first word depends mostly on how long the model thinks. Lower the reasoning effort, and measure it again.

**Show:** [paper] A long thinking bar and a short one, each followed by text; the stopwatch.

## Scene 10: Inside an agent
*Source: Streaming in an agent*

**Headline:** In an agent, ==most replies are tool calls==

**Say:** Now put this into an agent. It sends several requests for one answer, and most of them end in a tool call.

**Show:** [wood] Four request cards: three with a wrench, the last with text.

## Scene 11: The loop waits
*Source: Streaming in an agent*

**Headline:** The loop needs ==the whole reply==

**Say:** Tool calls arrive in pieces too, and the loop needs the complete reply before it can run a tool. So for the loop, nothing changes.

**Show:** [blueprint] Puzzle pieces of a tool call come together; the red loop.

## Scene 12: Show, wait, go on
*Source: Streaming in an agent*

**Headline:** Show it, wait, ==go on==

**Say:** You show the text as it arrives, wait for the end, and then continue with the whole reply.

**Show:** [paper] Three step cards: show, wait, continue.

## Scene 13: A status line
*Source: Streaming in an agent*

**Headline:** "Checking ==the stock…=="

**Say:** While a tool runs, there's nothing to stream. A short status line, such as "Checking the stock", tells the customer that something is happening.

**Show:** [café street set] The phone with the status line; the tray of croissants.

## Scene 14: Often better
*Source: Streaming in an agent*

**Headline:** Slow lookup? ==Say so.==

**Say:** For a lookup that takes long, this often helps more than streaming does.

**Show:** [night] The scales: status line heavier than the tap.

## Scene 15: No way back
*Source: Streaming in an agent*

**Headline:** Shown text ==can't be taken back==

**Say:** There's a risk as well, because once a customer has read a piece of text, you can't take it back.

**Show:** [dark] A bubble with a red cross that comes too late; the eye.

## Scene 16: Checks need it all
*Source: Streaming in an agent*

**Headline:** Checks read ==the whole reply==

**Say:** Your safety checks look at the whole reply before anyone sees it. That isn't possible if you show each word at once.

**Show:** [paper] The shield before a whole reply; the tap goes past it.

## Scene 17: Two choices
*Source: Streaming in an agent*

**Headline:** Hold it back, ==or accept the risk==

**Say:** You can hold the text back until the check has passed, or check it piece by piece and accept that something may slip through.

**Show:** [wood] Left the barrier with the whole reply; right the sieve of pieces.

## Scene 18: The café's choice
*Source: Streaming in an agent*

**Headline:** Short replies: ==check first==

**Say:** For the café's order chat, the replies are short, so a check before showing them is the safer choice.

**Show:** [blueprint] The reply with a tick, then the customer.

## Scene 19: It broke off
*Source: Common mistakes*

**Headline:** Wait for ==the last event==

**Say:** A stream can also break off in the middle, so wait for the last event before you treat a reply as finished.

**Show:** [dark] The row of event cards, the last one dashed.

## Scene 20: The answer
*Source: Recap*

**Headline:** Give them ==something to read==

**Say:** So why do a few seconds feel so long? People see nothing, so show them the text as it's written, or a status line while a tool runs.

**Show:** [paper] The red tap in the middle with drops; strips `the text` and `a status line`.

## Scene 21: Next
*Source: closing line; front matter next*

**Headline:** Next: ==into daily use==

**Say:** Next, you'll bring the café's agents into daily use.

**Show:** [night] End card, with the red tap.
