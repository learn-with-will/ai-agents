---
lesson: traces
number: "18.1"
title: "Traces"
style: paper
topic: "Traces"
question: "What did your agent really do?"
motif: "red receipt"
next: { number: "18.2", title: "An agent that did the wrong thing" }
url: https://learn-with-will.github.io/ai-agents/lesson/traces
---

# Script: Traces

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red receipt is the motif: a trace, one line a step. Blue head = the order assistant; blue bar = a model request, green bar = a tool call.

---

## Scene 1: The question
*Source: Why you need it*

**Headline:** What did your agent ==really do?==

**Say:** What did your agent really do? Its reply won't tell you, but traces will, because they keep a record of every step.

**Show:** [paper] The question. On the right the red receipt, a long paper strip with one line a step.

## Scene 2: Three teas
*Source: Why you need it*

**Headline:** Charged for teas ==nobody ordered==

**Say:** A customer complains that the order assistant charged them for teas they never ordered. And when you look at the reply, it seems fine: "Sure, three teas it is."

**Show:** [café street set] The customer; three cups; the bubble `Sure, three teas it is.`

## Scene 3: What is missing
*Source: Why you need it*

**Headline:** The conversation ==is gone==

**Say:** So which tools did it call, what did it send them, and what came back? The reply doesn't say, and the conversation is gone.

**Show:** [night] Three dashed cards: tools, inputs, results; the strip `gone`.

## Scene 4: A trace
*Source: Why you need it*

**Headline:** Trace: ==one task, start to finish==

**Say:** To answer that, you need a trace. That's the record of one task from start to finish, made of timed steps.

**Show:** [wood] The receipt unrolls next to a stopwatch; strip `one task`.

## Scene 5: A span
*Source: Why you need it*

**Headline:** Each step is ==a span==

**Say:** Each of those steps is called a span. It has a start, an end and some details, such as which tool was called.

**Show:** [blueprint] One bar on a line, with start and end marked, and a small card of details.

## Scene 6: The task
*Source: The tree of an agent*

**Headline:** One span ==for the whole task==

**Say:** Spans can sit inside other spans, and an agent only needs three kinds. The outer one covers the whole task, so you get one for each customer message.

**Show:** [paper] A long slate bar labelled `the task`, with two empty rows waiting under it.

## Scene 7: Requests and tools
*Source: The tree of an agent*

**Headline:** Inside it: ==requests and tools==

**Say:** Inside it, there's a span every time the model is asked something, and another one every time a tool is called.

**Show:** [map] The same long bar; blue request bars, then green tool bars drop in under it.

## Scene 8: Two wrappers
*Source: Two wrappers*

**Headline:** Two wrappers ==do the recording==

**Say:** You don't have to touch the agent's loop to record all this. You put a wrapper around the model, and another around the function that runs the tools.

**Show:** [blueprint] The red loop in the middle; a frame closes around the blue head, another around the wrench.

## Scene 9: Open, call, close
*Source: Two wrappers*

**Headline:** The loop ==doesn't change==

**Say:** A wrapper opens a span, calls the original and closes the span again. So the loop itself doesn't change.

**Show:** [wood] Three step cards: open, call, close, joined by the thread.

## Scene 10: An open standard
*Source: Why you need it*

**Headline:** OpenTelemetry: ==an open standard==

**Say:** The lesson does this with OpenTelemetry. It's an open standard that many monitoring services can read, so your code doesn't depend on one of them.

**Show:** [map] The receipt in the middle, with threads to three services.

## Scene 11: One order
*Source: Try it*

**Headline:** Two lattes ==and a scone==

**Say:** Let's try it with an order for two lattes and a scone. The trace shows one task, with four requests and three tool calls inside.

**Show:** [café street set] The bubble with the order; a score card for requests and one for tool calls.

## Scene 12: Follow it
*Source: Try it*

**Headline:** Menu, then lattes: ==40 left==

**Say:** Now you can follow what happened. The assistant read the menu first, then checked the lattes and found that there were forty left.

**Show:** [paper] The receipt with its first lines; menu board and cup beside it.

## Scene 13: No scone
*Source: Try it*

**Headline:** No scone, ==so no order==

**Say:** Then it checked the scone, and there were none. So it asked the customer what to do, and that's why no order was placed.

**Show:** [wood] The empty plate, the bubble `No scone. What now?`, the empty order pad.

## Scene 14: Tokens
*Source: Try it*

**Headline:** Every request ==shows its tokens==

**Say:** You can also see how many tokens each request read and wrote, and that the last one stopped with an answer.

**Show:** [blueprint] Four blue bars with their numbers; the last one ends in a tick.

## Scene 15: Only the requests
*Source: Common mistakes*

**Headline:** Tool calls are ==half the story==

**Say:** You might think it's enough to record the model requests. But in an agent, the tool calls tell half of the story.

**Show:** [dark] The receipt with its green lines missing, then the green lines come back.

## Scene 16: No task span
*Source: Common mistakes*

**Headline:** Without the task, ==loose steps==

**Say:** Keep the span for the task as well, because without it the other spans don't belong together.

**Show:** [paper] Loose bars lie about; the long task bar arrives and they line up under it.

## Scene 17: What you record
*Source: Common mistakes*

**Headline:** Decide ==what you record==

**Say:** Inputs and results can contain names and addresses, so decide on purpose what you keep.

**Show:** [night] A card with a name and an address; the padlock.

## Scene 18: Read good ones
*Source: Common mistakes*

**Headline:** Read a few ==good traces==

**Say:** It also helps to read a few good traces before anything goes wrong, so that you recognize a bad one.

**Show:** [wood] Three receipts with ticks, one with a cross.

## Scene 19: The answer
*Source: Recap*

**Headline:** What did it do? ==Read the trace==

**Say:** So what did your agent really do? Open the trace of that task, and you can follow it from the first request to the final answer.

**Show:** [paper] The red receipt in the middle, a line for each step; strips `first request` and `final answer`.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==find a mistake==

**Say:** Next, you'll use a trace to find a mistake.

**Show:** [night] End card, with the red receipt.
