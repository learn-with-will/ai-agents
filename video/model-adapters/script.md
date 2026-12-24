---
lesson: model-adapters
number: "2.6"
title: "Model adapters"
style: paper
topic: "Model adapters"
question: "How do you switch models without rewriting everything?"
motif: "red adapter plug"
next: { number: "3.1", title: "System prompts" }
url: https://learn-with-will.github.io/ai-agents/lesson/model-adapters
---

# Script: Model adapters

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the model is a blue machine head, your code is a laptop. The red adapter plug is the motif: one side fits your
code, the other side fits one provider. Providers are names on paper, never logos.

---

## Scene 1: The question
*Source: goal; Why you need it; The interface*

**Headline:** How do you switch models ==without rewriting everything?==

**Say:** How do you switch models without rewriting everything? You write model adapters, small pieces of code that sit between your program and each provider.

**Show:** [paper] The question. On the right the red adapter plug.

## Scene 2: Four times over
*Source: Why you need it*

**Headline:** Nobody writes ==an agent four times==

**Say:** The first four lessons here showed every example four times, once for each option. An agent has far more code than that, and nobody wants to write it four times.

**Show:** [wood] Four small code sheets named `Gemini`, `Ollama`, `OpenAI`, `Claude`; then a tall pile of sheets beside each.

## Scene 3: A better model comes out
*Source: Why you need it*

**Headline:** A better model ==comes out==

**Say:** And when a better or cheaper model comes out, you don't want to rewrite the café's assistant just to use it.

**Show:** [café street set] The café; the assistant's laptop; a new head arrives with a tag `new`; red strip `rewrite it all?`.

## Scene 4: One interface
*Source: Why you need it*

**Headline:** One interface ==in front of them all==

**Say:** So put the providers behind one small interface. The rest of your program asks it for a reply, and doesn't need to know which provider answers.

**Show:** [night] Laptop left, a wall socket in the middle labelled `one interface`; four names behind it on the right; a thread from the laptop stops at the socket.

## Scene 5: What an adapter does
*Source: The interface (Adapter)*

**Headline:** An adapter ==translates==

**Say:** An adapter is code that translates between your program's own terms and those of one provider.

**Show:** [paper] The red adapter plug large in the middle; left slip `your terms`, right slip `their terms`, arrows both ways.

## Scene 6: There and back
*Source: Three adapters*

**Headline:** Translate, send, ==translate back==

**Say:** It takes your messages and turns them into the provider's format. Then it sends the request, and turns the answer into a reply your program understands.

**Show:** [blueprint] Laptop, red adapter plug, model in a row; an envelope goes right, turning from cream to yellow at the plug; the answer comes back below.

## Scene 7: One word for finished
*Source: Three adapters (code: the stop words)*

**Headline:** Two words, ==one meaning==

**Say:** Take a finished answer. One provider says completed and another says end turn, but after the adapter, your program only ever sees the word answer.

**Show:** [wood] Slips `completed` and `end_turn` on the left, threads into the red adapter plug, one slip `answer` out on the right.

## Scene 8: The same reply
*Source: The interface (Reply)*

**Headline:** Every reply ==looks the same==

**Say:** So every reply looks the same to you. It has the text, any tool calls, the reason the model stopped, and the tokens it used.

**Show:** [paper] A big sheet `Reply`; four lines arrive, one on each phrase.

## Scene 9: The sealed box
*Source: The interface (raw)*

**Headline:** One part ==stays sealed==

**Say:** It also carries the provider's own items, exactly as they came. Your program never looks inside, and only hands them back with the next request.

**Show:** [night] A sealed box with a lock, labelled `raw`; a thread from the model to the laptop and back again carries it.

## Scene 10: Why sealed
*Source: The interface (raw); Common mistakes*

**Headline:** Don't drop ==the reasoning==

**Say:** That's because providers want their reasoning items returned unchanged, so don't throw any of it away.

**Show:** [paper] The box opened to show cards `reasoning` and `text`; a red cross over scissors; green strip `unchanged`.

## Scene 11: Three adapters
*Source: Why you need it; Three adapters; Recap*

**Headline:** Four options, ==three adapters==

**Say:** Four options need only three adapters, by the way, because Ollama accepts OpenAI's request format. It shares that adapter and just uses a different address.

**Show:** [map] Three plugs in a row; `Gemini`, `Claude` on one each; `OpenAI` and `Ollama` both threaded to the middle one.

## Scene 12: One setting
*Source: One setting*

**Headline:** One setting ==picks the model==

**Say:** Then one setting picks the adapter and the model. Change its value, run the same program again, and a different provider answers.

**Show:** [dark] A terminal with `CAFE_MODEL=ollama`; the value changes to `claude`; the thread from the laptop moves from one head to another.

## Scene 13: What doesn't fit
*Source: What an interface hides*

**Headline:** It only covers ==what they share==

**Say:** All this has a cost. The interface covers only what the providers have in common, so a feature that just some of them have won't fit.

**Show:** [paper] Three overlapping circles for the providers; the middle marked `the interface`; a piece at the edge with a red cross.

## Scene 14: Don't add everything
*Source: Common mistakes*

**Headline:** Too many options ==spoil it==

**Say:** You might want to add every provider's options to fix that. But then it ends up harder to use than the packages it was hiding.

**Show:** [wood] The red adapter plug sprouts prongs in every direction; red strip `harder to use`.

## Scene 15: Test again
*Source: What an interface hides; Common mistakes*

**Headline:** Same instructions, ==different answers==

**Say:** The models still behave differently, too. The same instructions can work well on one and badly on another, so test again after you switch.

**Show:** [half paper, half dark] The same sheet `instructions` on both sides; left head with a green tick, right head with a red cross; strip `test again`.

## Scene 16: Not halfway
*Source: What an interface hides*

**Headline:** No switching ==halfway through==

**Say:** And don't switch halfway through a conversation, because those sealed items belong to the provider that wrote them.

**Show:** [blueprint] A row of chat bubbles; the sealed box moves toward another head and stops at a barrier.

## Scene 17: Ready-made
*Source: Why you need it*

**Headline:** This one ==is our own==

**Say:** This interface is our own code, written for the course, so it isn't a standard. There are packages that do the same job for many more providers.

**Show:** [paper] The laptop with the red adapter plug, note `ours`; a crate of many plugs, note `for example LiteLLM`.

## Scene 18: The answer
*Source: Recap; One setting*

**Headline:** One interface, ==one setting==

**Say:** So how do you switch models without rewriting everything? Your code talks to one interface, an adapter translates for each provider, and you change one setting.

**Show:** [paper] Laptop, red adapter plug, and three heads behind it; the thread moves from one head to the next.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==system prompts==

**Say:** Next, chapter 3 writes the instructions that turn a model into the café's assistant.

**Show:** [night] End card, with the red adapter plug.
