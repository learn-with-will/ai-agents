---
lesson: ai-agents
number: "1.1"
title: "AI agents"
style: paper
topic: "AI agents"
question: "How does an AI agent get things done?"
motif: "red order ticket"
next: { number: "1.2", title: "Workflows and agents" }
url: https://learn-with-will.github.io/ai-agents/lesson/ai-agents
---

# Script: AI agents

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop, the shop is a till. The red order ticket is the motif.

---

## Scene 1: The question
*Source: goal; Why you need it*

**Headline:** How does an AI agent ==get things done?==

**Say:** How does an AI agent get things done? One café order is enough to show how AI agents work.

**Show:** [paper] The question. On the right the red order ticket.

## Scene 2: A chat order
*Source: Why you need it*

**Headline:** Two lattes and ==a scone, please==

**Say:** Corner Café wants customers to order by chat, and a message comes in asking for two lattes and a scone.

**Show:** [café street set] The café; a phone, then a chat bubble with the order.

## Scene 3: Four things to do
*Source: Why you need it*

**Headline:** Four jobs ==in one message==

**Say:** Something has to read today's menu, check whether any scones are left, place the order and say what it costs.

**Show:** [wood] Menu, scone, red order ticket and price tag arrive in a row, joined by thread, each on its words.

## Scene 4: A model on its own
*Source: Why you need it; The model*

**Headline:** A model ==only writes replies==

**Say:** A language model can't do that alone. It writes replies, but it has never seen the café's stock list and it can't press the buttons on the till.

**Show:** [paper] The blue model head, a reply bubble; the stock list and the till arrive, each with a red cross.

## Scene 5: It can only guess
*Source: The model*

**Headline:** Any scones left? ==It can only guess==

**Say:** So if you ask it whether there are scones left, it can only guess or say it doesn't know.

**Show:** [dark] The question bubble on the left, the model on the right, a big question mark, strip `a guess`.

## Scene 6: The turn
*Source: Why you need it*

**Headline:** Model plus program: ==an agent==

**Say:** What it can do is work out what needs to happen and say so. Connect it to a program that does those things, and you have an agent.

**Show:** [night] The model with a bubble `check the stock`; a laptop arrives, a red thread ties them, strip `AI agent`.

## Scene 7: Tools
*Source: Tools*

**Headline:** A tool is ==a function in your code==

**Say:** That program gives the model some tools. A tool is a function in your code that the model may ask you to run.

**Show:** [blueprint] The laptop; a wrench comes out of it; slip `a function in your code`, note `the model may ask for it`.

## Scene 8: Three tools
*Source: Tools*

**Headline:** The café offers ==three tools==

**Say:** The café has three of them: one reads the menu, one checks how many of an item are left, and one places an order.

**Show:** [wood] Slip `the café’s tools`; three cards with picture and name: `get_menu`, `check_stock`, `place_order`, each on its words.

## Scene 9: It only asks
*Source: Tools (You might think)*

**Headline:** The model asks, ==your code runs it==

**Say:** You might think the model runs those functions itself, but it only asks. Your code does the running, so it can check each request first.

**Show:** [half dark, half paper] Left: the model and a wrench, struck through. Right: the laptop with a request ticket, strip `your code runs it`, note `and can check it first`.

## Scene 10: The loop
*Source: The loop*

**Headline:** One request is ==rarely enough==

**Say:** And one request is rarely enough, because the model needs the stock before it can order. So your program works in a loop.

**Show:** [paper] `stock` then `order` as two slips; then the model and the laptop with two arrows circling between them, strip `the loop`.

## Scene 11: Round one, send
*Source: The loop (diagram)*

**Headline:** Send the message ==and the tools==

**Say:** With our order, your code starts by sending the model the customer's message and the list of tools.

**Show:** [blueprint] Laptop left, model right; an envelope and a tool list travel along the thread to the model.

## Scene 12: Two lookups
*Source: The loop (diagram)*

**Headline:** The model ==wants facts first==

**Say:** The model wants facts first, so it asks for two lookups, lattes and scones. Your code runs both and sends back the results.

**Show:** [wood] Model, laptop and till in a row; two request slips go from the model to the laptop, on to the till, and the result comes back.

## Scene 13: What came back
*Source: The loop (diagram)*

**Headline:** 40 lattes, ==0 scones==

**Say:** There are forty lattes left and no scones. Now that the model knows that, it picks the next step and asks for two lattes.

**Show:** [paper] A cup with the figure 40, a scone with the figure 0, then the model with a bubble `order 2 lattes`.

## Scene 14: The order goes through
*Source: The loop (diagram)*

**Headline:** No more requests, ==so the loop ends==

**Say:** Your code places the order and reports back. The model has nothing more to ask for, so it writes the customer a reply and the loop ends.

**Show:** [wood] The till with a receipt `order 1 · €7.00`; the model; then the phone with its reply, red strip `the loop ends`.

## Scene 15: Nobody wrote the steps
*Source: The loop (last para)*

**Headline:** The steps ==aren't in your code==

**Say:** Those steps aren't written anywhere in your code. With scones in stock, the model could have ordered one too, because it chooses from each result.

**Show:** [night] A blank code sheet with note `no fixed steps`; then scone in stock leads to a ticket with a scone on it.

## Scene 16: A plain chatbot
*Source: What isn't an agent*

**Headline:** A chatbot ==has no tools==

**Say:** A chatbot that only answers from its training and your message can't do this, because it has no tools to act with.

**Show:** [paper] A phone with chat bubbles; an empty dashed outline where the wrench would be, note `no tools`; stamp `not an agent`.

## Scene 17: A workflow
*Source: What isn't an agent*

**Headline:** Fixed steps ==make a workflow==

**Say:** But if your code fixes the steps in advance, what you've built is a workflow.

**Show:** [wood] Three numberless cards `check stock`, `order`, `reply` nailed in a row on a straight line, strip `workflow`.

## Scene 18: Two runs, two routes
*Source: Common mistakes*

**Headline:** Two runs, ==two routes==

**Say:** When the model does choose, don't expect the same steps every time. Two runs can take different routes to the same result.

**Show:** [map] Two threads leave one bubble by different stops and meet at the same red order ticket.

## Scene 19: The answer
*Source: Why you need it; The loop; Recap*

**Headline:** The model picks, ==your code acts==

**Say:** So how does an AI agent get things done? The model picks each step, your code carries it out, and that repeats until there's a final answer.

**Show:** [paper] Model and laptop with the loop between them, strips `picks the step` and `carries it out`; the red order ticket in the middle.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==workflows and agents==

**Say:** Next, in lesson 1.2, we put agents beside workflows, where your code chooses the steps.

**Show:** [night] End card, with the red order ticket.
