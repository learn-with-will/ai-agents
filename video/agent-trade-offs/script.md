---
lesson: agent-trade-offs
number: "1.3"
title: "Agent trade-offs"
style: paper
topic: "Agent trade-offs"
question: "When is an AI agent worth it?"
motif: "red price tag"
next: { number: "2.1", title: "API access" }
url: https://learn-with-will.github.io/ai-agents/lesson/agent-trade-offs
---

# Script: Agent trade-offs

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop. The red price tag on the agent is the motif.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** When is an AI agent ==worth it?==

**Say:** When is an AI agent worth it? There are a few agent trade-offs to weigh before you build one.

**Show:** [paper] The question. On the right the red price tag, `AI agent` written on it.

## Scene 2: A good assistant
*Source: Why you need it*

**Headline:** It takes ==almost any order==

**Say:** The café's order assistant can take almost any order without anyone writing a branch for it, and the owner likes that.

**Show:** [café street set] The café; the model, order bubbles arriving, then the owner's photo.

## Scene 3: A second agent
*Source: Why you need it*

**Headline:** An agent for ==the sales report?==

**Say:** So now the owner wants a second agent, for the nightly sales report. Before building it, look at what an agent costs.

**Show:** [city night set] The report on a clipboard; then the red price tag.

## Scene 4: Tokens
*Source: What an agent costs (Tokens)*

**Headline:** You pay ==by the token==

**Say:** The first cost is tokens, the small pieces of text a hosted model charges you for. A single call is one request, but an agent sends one per step.

**Show:** [paper] A sentence cut into pieces, coins under them; then rows: `single call` one envelope, `agent` three envelopes.

## Scene 5: Each request repeats
*Source: What an agent costs (Tokens)*

**Headline:** Each request ==repeats the conversation==

**Say:** And each request repeats the whole conversation so far, so an order with three steps sends three requests, and the third repeats almost everything in the first two.

**Show:** [blueprint] Three stacks, `request 1`, `2`, `3`, each taller; the repeated part is pale, the new part red.

## Scene 6: Time
*Source: What an agent costs (Time)*

**Headline:** One step ==waits for the last==

**Say:** Then there's the time it takes. An agent usually can't start a step until the last one is done, so the customer waits for all of them.

**Show:** [paper] A stopwatch; three bars end to end along a lane, one after another; strip `the customer waits`.

## Scene 7: Chat or checkout
*Source: What an agent costs (Time)*

**Headline:** Fine in chat, ==not at checkout==

**Say:** That's fine in a chat, but on a checkout page that has to respond at once, it may not be.

**Show:** [half paper, half dark] Left: phone with chat, green strip `fine`. Right: browser with a pay button, red strip `maybe not`.

## Scene 8: Predictability
*Source: What an agent costs (Predictability)*

**Headline:** Same request, ==different steps==

**Say:** The third cost is predictability. The same request might take three steps today and five tomorrow.

**Show:** [wood] Two rows of step cards: `today` three, `tomorrow` five.

## Scene 9: One wrong step
*Source: What an agent costs (Predictability)*

**Headline:** Two read ==as ten==

**Say:** And if it reads two as ten early on, that mistake can affect everything after it.

**Show:** [paper] Slip `two` struck out, red `10`; then a scatter of cups fills the frame.

## Scene 10: Judgment
*Source: When an agent fits (table)*

**Headline:** Sign one: ==it needs judgment==

**Say:** So what makes that worth paying? OpenAI's guide looks for decisions that need judgment, like what to suggest when an item is sold out.

**Show:** [night] Slip `needs judgment`; an empty plate `scones: sold out`, and the model with a question between a cake and a cup.

## Scene 11: Two more signs
*Source: When an agent fits (table)*

**Headline:** Messy rules, ==plain language==

**Say:** It also looks for rules that are hard to maintain, and requests in plain language, like something sweet to go with my coffee.

**Show:** [paper] Left: a tangle of branches, strip `rules hard to maintain`. Right: bubble `something sweet to go with my coffee`, strip `plain language`.

## Scene 12: Question one
*Source: Four questions (1)*

**Headline:** Can you ==write the steps down?==

**Say:** Then ask four questions before you build. Could you write the steps down now? If so, a workflow or plain code will do.

**Show:** [blueprint] Big figure 1; a sheet with steps being written; strips `a workflow` or `plain code`.

## Scene 13: Question two
*Source: Four questions (2)*

**Headline:** Is the result ==worth the cost?==

**Say:** Is the result worth more tokens and more waiting? Taking orders all day is, but changing a label once a month isn't.

**Show:** [wood] Figure 2, with a coin and a stopwatch under it; two rows: order tickets with a green tick, one label with a red cross.

## Scene 14: Question three
*Source: Four questions (3)*

**Headline:** Can the model ==do it at all?==

**Say:** Can the model do the job at all? Try it by hand in a chat first, because if it struggles there, a loop won't fix it.

**Show:** [paper] Figure 3; a finger tapping a chat phone, note `try it by hand first`, and the model; red strip `a loop won't fix it`.

## Scene 15: Question four
*Source: Four questions (4)*

**Headline:** Can a mistake ==be undone?==

**Say:** And can a mistake be caught or undone? An order the customer confirms is safe enough, but an agent paying suppliers on its own isn't.

**Show:** [dark] Figure 4; left the ticket, green strip `customer confirms`; right the model sending coins away, red strip `pays on its own`.

## Scene 16: Test the report
*Source: Four questions (last para); Jobs that don't need an agent*

**Headline:** Four yeses ==for the order assistant==

**Say:** The order assistant gets a yes on all four. Now try them on that sales report.

**Show:** [paper] A checklist with the four questions ticked; then the report clipboard arrives.

## Scene 17: Plain code
*Source: Jobs that don't need an agent*

**Headline:** Adding up is ==a job for code==

**Say:** It ends in text, so you might think it's a job for a model. But adding up yesterday's orders is arithmetic, and plain code gets it exactly right for free.

**Show:** [wood] The report; the model struck through; the laptop with a sum, green strip `exact, and free`.

## Scene 18: One call at the end
*Source: Jobs that don't need an agent*

**Headline:** Then one call ==for the wording==

**Say:** A single model call can then turn the numbers into a friendly sentence for the owner.

**Show:** [blueprint] Laptop with the total, thread to the model, thread to a note for the owner.

## Scene 19: The answer
*Source: Recap*

**Headline:** Worth it ==when all four hold==

**Say:** So when is an AI agent worth it? When the steps can't be planned, the result is worth the cost, the model can do the job, and mistakes can be caught.

**Show:** [paper] The red price tag on the model; four green-ticked lines arrive, one on each phrase.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==API access==

**Say:** Next, chapter 2 connects your code to a model, starting with access in lesson 2.1.

**Show:** [night] End card, with the red price tag.
