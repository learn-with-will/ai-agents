---
lesson: the-agent-loop
number: "5.1"
title: "The agent loop"
style: paper
topic: "The agent loop"
question: "How does an agent keep going?"
motif: "red loop"
next: { number: "5.2", title: "Parallel tool calls" }
url: https://learn-with-will.github.io/ai-agents/lesson/the-agent-loop
---

# Script: The agent loop

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop. The red loop is the motif: the round trip, repeated. A tool
call is a blue card, a tool result a green one, the conversation a notebook. The local model used for the real runs stays
in the lesson.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** How does an agent ==keep going?==

**Say:** How does an agent keep going? That's the job of the agent loop, and your own code runs it.

**Show:** [paper] The question. On the right the red loop.

## Scene 2: Two lattes and a scone
*Source: Why you need it*

**Headline:** Two lattes ==and a scone==

**Say:** Somebody at Corner Café asks for two lattes and a scone. The model can't order those yet, because first it needs to know what's in stock.

**Show:** [café street set] The café; a customer with the bubble; then the model with a question mark and note `in stock?`.

## Scene 3: More than one trip
*Source: Why you need it*

**Headline:** One round trip ==isn't enough==

**Say:** In lesson 4.1 a single round trip was enough. The model asked for the menu, your code sent it, and the model answered.

**Show:** [paper] Model left, laptop right; a thread over, a menu back, then a bubble `answer` at the model.

## Scene 4: You can't know the number
*Source: Why you need it*

**Headline:** How many trips? ==You can't know==

**Say:** This order takes more than that, and you can't know in advance how many trips it will be, because the model decides as it goes.

**Show:** [dark] Three small loops in a row, the third fading into a dashed one with a question mark; the model on the right.

## Scene 5: The agent loop
*Source: Why you need it*

**Headline:** Repeat until ==it stops asking==

**Say:** So your program repeats the round trip until the model stops asking for tools. That repetition is the agent loop.

**Show:** [night] The red loop turns; model and laptop on either side; strip `the agent loop`.

## Scene 6: Send
*Source: The four steps (1)*

**Headline:** First, ==send everything==

**Say:** Let's go round it once. Your code sends the model the whole conversation, along with the definitions of the tools it can use.

**Show:** [blueprint] Laptop left, model right; a notebook and a red tools card between them, on the thread.

## Scene 7: The reply
*Source: The four steps (2)*

**Headline:** No tool calls? ==Then stop==

**Say:** The model replies, and your code adds that reply to the conversation. If there are no tool calls in it, the loop is over.

**Show:** [paper] The model's reply card moves into the open notebook; then a dashed `no tool calls` leads to strip `stop`.

## Scene 8: Run every tool
*Source: The four steps (3); The code*

**Headline:** Run ==every tool it asks for==

**Say:** If there are some, your code runs every one of them, because a single reply can ask for several.

**Show:** [wood] One reply sheet with three blue cards; each gets a wrench, one after another.

## Scene 9: And round again
*Source: The four steps (4); The code (Key idea)*

**Headline:** Add the results, ==go again==

**Say:** The results go into the conversation too, and then it's back to the start. So every turn adds a reply and its results.

**Show:** [paper] The open notebook: blue and green rows stack up, turn by turn; the red loop beside it.

## Scene 10: Keep the whole reply
*Source: The code; Common mistakes*

**Headline:** Keep ==the whole reply==

**Say:** You might think the text of each reply is all you need to keep. But the results point back to the calls in it, so add the whole thing.

**Show:** [half dark, half paper] Left a sheet with only text, struck through; right the full reply with its blue card tied to a green one.

## Scene 11: Failed tools too
*Source: Common mistakes*

**Headline:** A failed tool ==needs a result too==

**Say:** Every call needs its result before you ask the model again, even when the tool failed. Then the result says what went wrong.

**Show:** [map] Two pairs of cards joined by thread; the second result has a red cross and the note `what went wrong`.

## Scene 12: Ways out
*Source: The four steps (table); Recap*

**Headline:** Three ways ==out of the loop==

**Say:** As for getting out, usually that's a final answer. A reply that was cut off ends the loop as well, and so does a refusal.

**Show:** [wood] The red loop left; three threads out to three cards arriving on their words: `answer`, `cut off`, `refused`.

## Scene 13: When nothing else does
*Source: Common mistakes*

**Headline:** A confused model ==can keep calling==

**Say:** But a confused model can go on calling tools, and on a paid plan the provider bills you for every request.

**Show:** [night] The model with blue cards piling up; a coin drops beside each; strip `every request`.

## Scene 14: Ten requests
*Source: The code (MAX_STEPS)*

**Headline:** The café stops ==after ten==

**Say:** So the café's loop has a step limit. After ten requests it stops, whatever the model does.

**Show:** [paper] The figure 10 counts up; a barrier comes down in front of the red loop; note `step limit`.

## Scene 15: A real run
*Source: Try it*

**Headline:** It skipped ==the stock check==

**Say:** When we ran it for real, the model ordered the lattes without checking the stock, although the tool's description says to do that first.

**Show:** [wood] Two steps on cards: `check stock` with a cross, `order` with two cups; a red thread jumps over the first.

## Scene 16: The code caught it
*Source: Try it*

**Headline:** The code ==refused the scone==

**Say:** Then it tried to order the scone. There weren't any left, and the café's own code caught that and refused.

**Show:** [paper] An order ticket on a thread to the laptop; a barrier; the scone as crumbs; stamp `refused`.

## Scene 17: Different every time
*Source: Try it*

**Headline:** Same order, ==different steps==

**Say:** The steps can change from run to run. In two other runs, the model checked both items and asked the customer before it ordered anything.

**Show:** [blueprint] Three rows, one per run: run 1 `order, order`; runs 2 and 3 `check, check, ask`.

## Scene 18: The answer
*Source: Recap*

**Headline:** It repeats ==until the answer==

**Say:** So how does an agent keep going? Your code runs the tools, adds the results and asks again, until there's an answer or it hits the limit.

**Show:** [paper] The red loop in the middle; `run`, `add`, `ask` round it on their words; an exit to `answer` or `limit`.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==parallel tool calls==

**Say:** Next, lesson 5.2 looks at replies that ask for several tools at once.

**Show:** [night] End card, with the red loop.
