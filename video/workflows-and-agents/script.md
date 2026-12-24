---
lesson: workflows-and-agents
number: "1.2"
title: "Workflows and agents"
style: paper
topic: "Workflows and agents"
question: "Who picks the next step, code or AI?"
motif: "red signpost"
next: { number: "1.3", title: "Agent trade-offs" }
url: https://learn-with-will.github.io/ai-agents/lesson/workflows-and-agents
---

# Script: Workflows and agents

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop. The red signpost (who points the way) is the motif.

---

## Scene 1: The question
*Source: goal; Three levels*

**Headline:** Who picks the next step, ==code or AI?==

**Say:** Who picks the next step, code or AI? That's the difference between workflows and agents.

**Show:** [paper] The question. On the right the red signpost, `code` one way and `AI` the other.

## Scene 2: Three jobs
*Source: Why you need it*

**Headline:** Three jobs ==for a model==

**Say:** The owner of Corner Café has three jobs for a model: write the specials board, sort the website's messages, and take orders by chat.

**Show:** [café street set] The café; a specials board, an envelope and a phone arrive on their words.

## Scene 3: One tool for everything?
*Source: Why you need it*

**Headline:** An agent ==for all three?==

**Say:** An agent could do all three, but for the first two it would be slower, cost more and be harder to test than a simpler program.

**Show:** [wood] The board and the envelope; stopwatch `slower`, coin `costs more`, magnifier `harder to test`.

## Scene 4: Three ways
*Source: Why you need it; Three levels*

**Headline:** Ask who decides ==the next step==

**Say:** There are three ways to use a model, and you can tell them apart by asking who decides the next step.

**Show:** [night] Three slips `single call`, `workflow`, `agent`; the red signpost under them, strip `who decides?`.

## Scene 5: A single call
*Source: Three levels (single call)*

**Headline:** Single call: ==one step==

**Say:** The simplest is a single call. For the specials board, your code sends the day's items, gets three friendly lines back, and there's no next step to decide.

**Show:** [paper] Laptop, model, specials board in a row, joined by thread; strip `one request, one reply`.

## Scene 6: A workflow
*Source: Three levels (workflow)*

**Headline:** Workflow: ==your code sets the path==

**Say:** In a workflow, your code joins several calls along a path you wrote in advance. The model does the work inside each step.

**Show:** [blueprint] A straight rail with three step cards, each holding a small model; the laptop at the start, strip `path set by your code`.

## Scene 7: An agent
*Source: Three levels (agent)*

**Headline:** Agent: ==the model sets the path==

**Say:** An agent works the other way around. The model picks each next step while it runs, and your code runs the tools and sets the limits.

**Show:** [paper] The model in the middle with dashed ways out to `menu`, `stock`, `order`, one drawn at a time; the laptop, strip `runs tools, sets limits`.

## Scene 8: Website messages
*Source: A workflow at the café*

**Headline:** Every message ==starts the same way==

**Say:** Take the café website's messages. They could be orders, complaints or questions, and they all go to the same first call, which works out which kind it is.

**Show:** [wood] Three envelopes labelled `order`, `complaint`, `question` go along threads to one model, strip `which kind?`.

## Scene 9: Three branches
*Source: A workflow at the café (diagram)*

**Headline:** Three branches, ==written in advance==

**Say:** Your code reads that label and sends the message down one of three branches, all of them written in advance.

**Show:** [blueprint] Tree: `label` to `order`, `complaint`, `question`; a note under each says what handles it.

## Scene 10: Routing
*Source: A workflow at the café*

**Headline:** Fixed path, ==easy to test==

**Say:** This pattern is called routing. Because the path is fixed, you can test every branch, and when something breaks you know which step to look at.

**Show:** [paper] Slip `routing`; a checklist with three branches ticked; then the one that broke, with an arrow and strip `look here`.

## Scene 11: Ordering by chat
*Source: An agent at the café*

**Headline:** Some orders ==need two steps==

**Say:** Ordering by chat isn't like that. Two lattes and a scone needs a stock check and then an order.

**Show:** [wood] Bubble `Two lattes and a scone`, then cards `stock`, `order` joined by thread.

## Scene 12: More steps
*Source: An agent at the café*

**Headline:** Others ==need four==

**Say:** But if someone wants two of anything under three euros, that takes the menu, a comparison, the stock and then an order.

**Show:** [dark] Bubble `Anything under €3? Two of it`, then four cards `menu`, `compare`, `stock`, `order`, one on each word.

## Scene 13: Same as last time
*Source: An agent at the café*

**Headline:** And some ==need a lookup==

**Say:** And for the same as last time, it has to look through that customer's history.

**Show:** [paper] Bubble `Same as last time`, a thread to a record sheet, strip `customer’s history`.

## Scene 14: You can't list them all
*Source: An agent at the café*

**Headline:** You'll always ==miss a case==

**Say:** You could write a branch for each case, but customers will keep finding ones you missed. An agent handles each by choosing steps from the tools it has.

**Show:** [night] A tree of branches with red question marks piling up at the edges; then the model with three tool cards.

## Scene 15: The price
*Source: An agent at the café*

**Headline:** That freedom ==has a price==

**Say:** You do pay for that freedom. More steps mean more requests, and an early mistake can carry through to the end.

**Show:** [paper] A row of envelopes growing with coins; then a line of step cards where the first is marked with a red cross and the red spreads along.

## Scene 16: Start simple
*Source: An agent at the café (You might think)*

**Headline:** Most advanced ==isn't always best==

**Say:** You might think an agent is best because it's the most advanced, but the companies selling these models advise against starting there.

**Show:** [half dark, half paper] Left: the model, `most advanced = best`, struck through. Right: a signpost, `start` one way and `agent` the other, strip `don’t start there`.

## Scene 17: What they say
*Source: An agent at the café (You might think)*

**Headline:** Pick the ==simplest thing that works==

**Say:** Anthropic recommends the simplest solution that works, and Microsoft says to write an ordinary function if one can do the job.

**Show:** [wood] Two cuttings: `Anthropic · the simplest solution that works`, `Microsoft · an ordinary function, if one can do the job`; a model and a laptop beside them.

## Scene 18: Mixing
*Source: Mixing levels*

**Headline:** You can ==mix them==

**Say:** You can mix them, too. The website's workflow can hand its order branch to the agent that takes orders.

**Show:** [blueprint] The routing tree again; the `order` branch leads on to the model, strip `agent`.

## Scene 19: The answer
*Source: Mixing levels (last para)*

**Headline:** Can you ==write the steps down?==

**Say:** So who picks the next step, code or AI? If you can write the steps down today, let your code decide. If you can't, let the model decide, inside limits you set.

**Show:** [paper] The red signpost in the middle; left the laptop, strip `you know the steps`; right the model, strip `you don’t`, note `inside limits you set`.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==agent trade-offs==

**Say:** Next, lesson 1.3 looks at what an agent costs and when it's worth it.

**Show:** [night] End card, with the red signpost.
