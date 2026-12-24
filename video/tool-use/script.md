---
lesson: tool-use
number: "4.1"
title: "Tool use"
style: paper
topic: "Tool use"
question: "How does a model use your tools?"
motif: "red wrench"
next: { number: "4.2", title: "Tool schemas" }
url: https://learn-with-will.github.io/ai-agents/lesson/tool-use
---

# Script: Tool use

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop. The red wrench is the motif: the tool. What the model
sends is a blue card, what comes back is a green card.

---

## Scene 1: The question
*Source: goal; The round trip (Key idea)*

**Headline:** How does a model ==use your tools?==

**Say:** How does a model use your tools? Tool use comes down to two requests, with your own code in between.

**Show:** [paper] The question. On the right the red wrench.

## Scene 2: Under three euros
*Source: Why you need it*

**Headline:** What can I get ==for under €3?==

**Say:** At Corner Café, a customer asks the chat assistant what they can get for under three euros.

**Show:** [café street set] The café; a customer with the bubble `What can I get for under €3?`.

## Scene 3: Never seen the menu
*Source: Why you need it*

**Headline:** It has never ==seen the menu==

**Say:** The model knows what cafés usually sell, but it has never seen this menu or its prices.

**Show:** [paper] The model; a cup, a croissant and a muffin with note `what cafés sell`; then the café's menu under a red cross.

## Scene 4: Pasting it in
*Source: Why you need it*

**Headline:** The menu ==keeps changing==

**Say:** You could paste the menu into the instructions, but the menu changes. And the café's program already has it, so the model only needs a way to ask.

**Show:** [wood] The menu on an instructions sheet, struck when it changes; the laptop with the menu; a thread from the model with a question mark.

## Scene 5: Tool use
*Source: Why you need it*

**Headline:** Tool use, ==or function calling==

**Say:** That's what tool use is for. Some providers call it function calling, and it means the same thing.

**Show:** [night] The red wrench in the middle; slips `tool use` and `function calling` either side with an equals sign.

## Scene 6: Describe the tool
*Source: A tool definition*

**Headline:** First, ==describe the tool==

**Say:** You start by describing the tool. A tool definition gives its name, says what it does, and lists the inputs it takes.

**Show:** [paper] A card `Tool definition`; the rows name, what it does and inputs arrive on their words; the red wrench beside it.

## Scene 7: What the model sees
*Source: A tool definition*

**Headline:** It only sees ==the description==

**Say:** The model never sees your function, only this definition. So the description is what it goes by when it decides whether the tool fits.

**Show:** [half dark, half paper] Left the laptop behind a lock, note `your function`; right the model reading the card, the description row marked.

## Scene 8: Request one
*Source: The round trip (diagram, step 1)*

**Headline:** Request one: ==question and tool==

**Say:** Now you can send the first request. Your code passes on the customer's question, with the definition right next to it.

**Show:** [blueprint] Laptop left, model right; an envelope and the definition card cross on the thread; strip `request 1`.

## Scene 9: The tool call
*Source: The round trip (Tool call)*

**Headline:** It answers with ==a tool call==

**Say:** The model needs the menu before it can answer, so it sends back a tool call. That's the tool's name, the inputs and an id.

**Show:** [wood] The model; a blue card `tool call` comes out, with its three rows arriving on their words.

## Scene 10: It waits
*Source: Common mistakes*

**Headline:** The model ==doesn't run it==

**Say:** You might think the model runs the function now. It can't, so it stops there and leaves the work to your code.

**Show:** [dark] The model beside a wrench, crossed out; strip `it stops here`; the laptop lights up on the right.

## Scene 11: Your code does the work
*Source: The round trip (diagram, step 3)*

**Headline:** Your code ==does the work==

**Say:** Your code looks up the menu and packs it into a tool result, with the same id as the call it answers.

**Show:** [paper] Laptop with the red wrench, a thread to the menu; a green card `tool result` comes out, the id marked.

## Scene 12: Why the id
*Source: Common mistakes (Losing the id)*

**Headline:** The id ==ties them together==

**Say:** You need that id because one reply can hold several calls, and each result has to find its own.

**Show:** [map] Three blue cards on the left, three green cards on the right in another order; three threads join each pair.

## Scene 13: Request two
*Source: Try it; The round trip (Key idea)*

**Headline:** Request two ==repeats everything==

**Say:** Then you send the second request. The model keeps nothing in between, so this one has the question, its own tool call and your result.

**Show:** [blueprint] A stack builds on the thread: envelope, blue card, green card; strip `request 2`.

## Scene 14: The answer comes back
*Source: Try it*

**Headline:** Prices ==from your own menu==

**Say:** Now the model can answer. Tea, scones and croissants are all under three euros, and the prices are right because they came from your menu.

**Show:** [wood] Tea, scone and croissant with tags `€2.20`, `€2.80`, `€2.60`, each on its word; a thread back to the menu.

## Scene 15: Sold out
*Source: Try it*

**Headline:** It offered ==sold-out scones==

**Say:** But the scones are sold out. The menu doesn't say that, and the model has no way to know unless you give it a tool for the stock.

**Show:** [night] The scone turns to crumbs; strip `sold out`; the model with a question mark; a dashed place `stock tool`.

## Scene 16: Just hello
*Source: Try it; Common mistakes*

**Headline:** Sometimes ==there's no call==

**Say:** It doesn't always ask for a tool, either. If a customer only says hello, there may be no call at all, so have your code check first.

**Show:** [paper] Bubble `Hello!`; the model replies `Hi there!`; a dashed place where the blue card would be; strip `check first`.

## Scene 17: The answer
*Source: Recap; The round trip*

**Headline:** It asks, ==your code runs it==

**Say:** So how does a model use your tools? It asks for one, your code runs it and sends back the result, and then the model answers.

**Show:** [paper] Model and laptop with two arrows between them; the red wrench in the middle; strips arrive on their words.

## Scene 18: Next
*Source: closing line; front matter next*

**Headline:** Next: ==tool schemas==

**Say:** Next, lesson 4.2 gives the assistant tools that take inputs.

**Show:** [night] End card, with the red wrench.
