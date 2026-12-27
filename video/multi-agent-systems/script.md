---
lesson: multi-agent-systems
number: "14.1"
title: "Multi-agent systems"
style: paper
topic: "Multi-agent systems"
question: "When do several agents beat one?"
motif: "red helpers"
next: { number: "14.2", title: "Subagents" }
url: https://learn-with-will.github.io/ai-agents/lesson/multi-agent-systems
---

# Script: Multi-agent systems

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the blue model head is the lead agent, and the red helpers (small red heads) are the agents that work for it. Keep both for the whole chapter. Blue card = tool call, green card = result.

---

## Scene 1: The question
*Source: summary*

**Headline:** When do several agents ==beat one?==

**Say:** When do several agents beat one? It's worth asking before you build one of these multi-agent systems, because they cost a lot more.

**Show:** [paper] The question. On the right the red helpers, three small heads in front of the blue lead.

## Scene 2: A big order
*Source: Why you need it*

**Headline:** One catering request ==needs a lot==

**Say:** Say the café gets a big catering request. To answer it, somebody needs the menu, the stock, recipes and allergens, prices, and an order for the supplier.

**Show:** [café street set] The guest; cards for each thing arrive as they are named.

## Scene 3: One conversation
*Source: Why you need it*

**Headline:** Everything lands ==in one conversation==

**Say:** One agent can do all that, but every result ends up in the same conversation, and the details that matter get buried under stock lists.

**Show:** [wood] The blue head; an open red suitcase fills with stock lists; `the details` at the bottom.

## Scene 4: Split it
*Source: Why you need it; definition*

**Headline:** Several agents, ==one job==

**Say:** So you could split the job between several agents. Each one gets its own instructions, tools and conversation, and they all work on the same order.

**Show:** [blueprint] Three red heads, each with a page of instructions, a wrench and a notebook.

## Scene 5: Manager
*Source: Two shapes*

**Headline:** A manager ==calls the others==

**Say:** There are two common ways to arrange them. In the first, one agent stays in charge as the manager, and calls the others like tools.

**Show:** [paper] The blue head at the top, threads down to three red heads; strip `manager`.

## Scene 6: Handoff
*Source: Two shapes*

**Headline:** A handoff ==passes the conversation on==

**Say:** The second is called a handoff, where one agent passes the conversation to another, and that one takes over.

**Show:** [map] A blue head, a red notebook carried along a thread to a red head; strip `handoff`.

## Scene 7: An empty start
*Source: What it gives you*

**Headline:** A helper starts ==with only its task==

**Say:** So what do you gain? Well, a helper starts with an empty conversation that holds only its task, and makes its own tool calls from there.

**Show:** [night] A red head and an open case with one entry, the task; blue calls and green results stack above it.

## Scene 8: A short report
*Source: What it gives you*

**Headline:** Only ==a short report== comes back

**Say:** When it's done it sends back a short report. The lead agent never sees the raw results, so its own conversation stays small.

**Show:** [paper] The red head with a full case; a small note goes along a thread to the blue head with a nearly empty case.

## Scene 9: Different tools
*Source: What it gives you*

**Headline:** Each helper gets ==its own tools==

**Say:** Helpers can also work at the same time, and with different tools. One that only reads documents can't place an order by mistake.

**Show:** [wood] Two red heads and clocks; a binder for one; the order pad with a red cross.

## Scene 10: A good result
*Source: What it gives you*

**Headline:** It can ==work very well==

**Say:** And it can work very well. Anthropic wrote that a lead agent with several helpers beat a single agent by ninety point two percent on its own research test.

**Show:** [night] A big figure 90.2 percent; strip `2025, internal test`.

## Scene 11: Somebody else's test
*Source: What it gives you; Common mistakes*

**Headline:** That was ==somebody else's task==

**Say:** Those were questions with many independent parts, though, and the models of that time, so don't take the number as a promise.

**Show:** [paper] A clipping with the result; slips `independent parts` and `the models of that time`; a stamp `no promise`.

## Scene 12: The bill
*Source: What it costs*

**Headline:** Fifteen times ==the tokens of a chat==

**Say:** It isn't cheap, either. In the same company's data, agents used about four times as many tokens as a chat, and multi-agent systems about fifteen times.

**Show:** [wood] Three stacks of coins: 1, 4 and 15.

## Scene 13: More to go wrong
*Source: What it costs*

**Headline:** More agents, ==more ways to fail==

**Say:** More can go wrong, too. A study of more than sixteen hundred runs found that the gains over simpler set-ups were often small.

**Show:** [dark] A crowd of small red heads, some grey; figure 1,600; strip `gains often small`.

## Scene 14: Start with one
*Source: What it costs: You might think*

**Headline:** More agents ==aren't always better==

**Say:** You might think more agents give better results, but often they don't. OpenAI's guide recommends getting the most out of a single agent first.

**Show:** [paper] Three red heads struck through; the blue head alone, ticked.

## Scene 15: When to split
*Source: What it costs*

**Headline:** Split it when ==it struggles==

**Say:** Then split it once that agent stops following complicated instructions, or keeps picking the wrong tool.

**Show:** [map] The blue head with a long instruction sheet and a red cross; three wrenches, the wrong one ringed.

## Scene 16: A test for the parts
*Source: One agent or several*

**Headline:** Can each part ==stand alone?==

**Say:** To see whether a job would split well, write its parts down. Could a helper do each one without asking about the others?

**Show:** [wood] The red clipboard with parts; question mark; scissors.

## Scene 17: Two jobs
*Source: One agent or several*

**Headline:** Steps that ==depend on each other==

**Say:** One customer's order fails that test, because every step depends on the last. Catering, with many separate lookups, may pass.

**Show:** [paper] Row one: cup, chained steps, `one agent`. Row two: separate cards, `several may help`.

## Scene 18: No agent at all
*Source: One agent or several; Common mistakes*

**Headline:** Sometimes it's ==just code==

**Say:** And a nightly sales report needs no agent at all, just code.

**Show:** [night] A laptop with a report; a blue head struck through.

## Scene 19: The answer
*Source: Recap*

**Headline:** Separate parts, ==and one that struggles==

**Say:** So when do several agents beat one? When the job has parts that don't depend on each other, and one agent is struggling with them.

**Show:** [paper] The red helpers beside the blue lead, each with its own card.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==the café's first subagent==

**Say:** Next, we'll build the café's first subagent.

**Show:** [night] End card, with the red helpers.
