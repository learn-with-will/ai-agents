---
lesson: conversations
number: "2.3"
title: "Conversations"
style: paper
topic: "Conversations"
question: "Why does a model forget what you said?"
motif: "red notebook"
next: { number: "2.4", title: "Model choice" }
url: https://learn-with-will.github.io/ai-agents/lesson/conversations
---

# Script: Conversations

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop. The red notebook is the conversation history, and the motif.

---

## Scene 1: The question
*Source: summary; Why you need it*

**Headline:** Why does a model ==forget what you said?==

**Say:** Why does a model forget what you said? In conversations with a model, the remembering is up to your code.

**Show:** [paper] The question. On the right the red notebook.

## Scene 2: One latte with it
*Source: Why you need it*

**Headline:** One latte ==with it, then==

**Say:** A customer asks the café's assistant whether it has oat milk, and hears that it does. Great, they write, one latte with it then, and how much is that?

**Show:** [café street set] The café; a customer; bubbles `Do you have oat milk?`, `Yes`, `Great, one latte with it then.`

## Scene 3: What is it?
*Source: Why you need it*

**Headline:** What does =="it"== mean?

**Say:** A person would remember the first question and know what they mean. A model doesn't, because it keeps nothing from one request to the next.

**Show:** [half paper, half night] Left: a person, a thought of oat milk, green tick. Right: the model with an empty bubble and a question mark.

## Scene 4: Never heard of it
*Source: Why you need it*

**Headline:** The model ==never heard of oat milk==

**Say:** So if the second request holds only the second question, the model has never heard of oat milk.

**Show:** [dark] An envelope with one slip `one latte with it`; the model; red strip `with what?`.

## Scene 5: The history
*Source: Why you need it; The history*

**Headline:** Your code ==keeps the history==

**Say:** Your code has to remember instead. It keeps a list of everything said so far, called the conversation history, and sends it with every request.

**Show:** [paper] The laptop; the red notebook opens, slip `conversation history`; a thread to the model.

## Scene 6: Three entries
*Source: The history*

**Headline:** The second request ==holds three entries==

**Say:** For our customer, that second request holds three entries: the first question, the model's reply and the new question. The model reads them all and answers the last one.

**Show:** [wood] Three slips stack up in the notebook page; a thread from the last to the model.

## Scene 7: Who said what
*Source: The history*

**Headline:** Each entry says ==who said it==

**Say:** Your code also marks who said what, so each entry belongs either to the person or to the model.

**Show:** [blueprint] The three entries again, each with a small head beside it: customer, model, customer; notes `user` and `assistant`.

## Scene 8: The loop
*Source: The chat loop*

**Headline:** Add, send, ==add the reply==

**Say:** In code, this is a small loop. It adds the question to the history, sends all of it, and adds the reply when it comes back.

**Show:** [paper] Three cards in a ring: `add the question`, `send it all`, `add the reply`, joined by arrows.

## Scene 9: The whole reply
*Source: The chat loop; Common mistakes*

**Headline:** Keep ==the whole reply==

**Say:** Add the whole reply, too, and not only its text. It can hold reasoning, and later on tool calls, and the hosted providers want those back as they came.

**Show:** [wood] Cards `text`, `reasoning`, `tool call`; all three move into the red notebook; strip `unchanged`.

## Scene 10: Instructions again
*Source: The chat loop; Recap*

**Headline:** Instructions ==go along every time==

**Say:** Your instructions aren't part of the history, so each request sends those again as well.

**Show:** [blueprint] The red notebook and a green sheet `instructions`; both go into three envelopes in a row.

## Scene 11: It works
*Source: Try it*

**Headline:** Now it knows ==what "it" is==

**Say:** When we ran this with a small local model, it understood what the customer meant, because the first question came along in the history.

**Show:** [night] The laptop with the model; bubble `one latte with it`, a thread to `oat milk`, green tick.

## Scene 12: A made-up price
*Source: Try it; Common mistakes*

**Headline:** It ==made up the price==

**Say:** The price it gave was made up, though. Nobody had shown it the menu, so it guessed something that sounds right.

**Show:** [paper] Bubble `$4.50 to $5.50`; the real price tag `€3.50` on the menu board; red strip `a guess`.

## Scene 13: It grows
*Source: The history grows*

**Headline:** The tenth question ==carries nine more==

**Say:** All this repeating adds up. By the tenth question, a request carries nine earlier questions and nine answers, so it reads more tokens every time.

**Show:** [blueprint] Ten columns growing from left to right, the new part red on top; notes `first question` and `tenth question`.

## Scene 14: Agents grow faster
*Source: The history grows*

**Headline:** An agent's history ==grows faster==

**Say:** For a short chat that hardly matters. But an agent also adds tool calls and results on every step, so its history grows much faster.

**Show:** [half paper, half dark] Left: a thin notebook, strip `a short chat`. Right: a tall stack of notebooks, strip `an agent`.

## Scene 15: Stored for you
*Source: Histories stored by the provider*

**Headline:** Some providers ==store it for you==

**Say:** Some providers can store the history for you. Then you only send the new message, along with the id of the previous reply.

**Show:** [map] The laptop; a server with the red notebook inside; an envelope with a small tag `id` travels to it.

## Scene 16: Our own
*Source: Histories stored by the provider*

**Headline:** This course ==keeps its own==

**Say:** That saves some code, but the conversation then lives at one provider. This course keeps its own, so it works with every provider and you can see what the model reads.

**Show:** [paper] The red notebook by the laptop; threads to `Gemini`, `Ollama`, `OpenAI`, `Claude`; an eye over the notebook.

## Scene 17: One each
*Source: Common mistakes*

**Headline:** One history ==for each customer==

**Say:** Just give each customer a history of their own, or one person's order shows up in another's chat.

**Show:** [wood] Two customers with one notebook between them, red cross; then a second notebook arrives, one each.

## Scene 18: The answer
*Source: Recap; Why you need it*

**Headline:** It keeps nothing, ==so your code does==

**Say:** So why does a model forget what you said? It keeps nothing between requests, and it only knows the conversation because your code sends the whole history each time.

**Show:** [paper] The model with an empty bubble; the laptop hands over the red notebook along a thread; green strip `the whole history`.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==model choice==

**Say:** Next, lesson 2.4 looks at choosing a model, and how much it should think.

**Show:** [night] End card, with the red notebook.
