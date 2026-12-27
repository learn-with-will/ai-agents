---
lesson: routing
number: "13.2"
title: "Routing"
style: paper
topic: "Routing"
question: "How does each message reach the right place?"
motif: "red signpost"
next: { number: "13.3", title: "Parallelization" }
url: https://learn-with-will.github.io/ai-agents/lesson/routing
---

# Script: Routing

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red signpost is the motif: the router, one board per route. The small blue head = the small model that sorts; the big one writes. No model or provider is named, because the lesson's table will date.

---

## Scene 1: The question
*Source: summary; Why you need it*

**Headline:** How does each message ==reach the right place?==

**Say:** How does each message reach the right place? With routing, a first step sorts the message, and only then does somebody answer it.

**Show:** [paper] The question. On the right the red signpost with its boards.

## Scene 2: One form
*Source: Why you need it*

**Headline:** One form ==for everything==

**Say:** Everything your café gets arrives through the same form on its website. One person wants two flat whites for nine in the morning.

**Show:** [café street set] Phone with the form; the guest; the bubble `Two flat whites for 9am`.

## Scene 3: Two more messages
*Source: Why you need it*

**Headline:** A cold latte ==and a question==

**Say:** Another one had a cold latte, and nobody said sorry. And somebody else would like to know if you're open on Boxing Day.

**Show:** [paper] Two bubbles with their people: `My latte was cold!`, `Open on Boxing Day?`.

## Scene 4: Three needs
*Source: Why you need it*

**Headline:** Each one ==needs something else==

**Say:** The order needs the order assistant with its tools. The complaint needs an apology and no promises, and the question needs facts.

**Show:** [wood] Three rows: order, thread, wrench; complaint, thread, `sorry`; question, thread, the café's binder.

## Scene 5: One prompt for all
*Source: Why you need it*

**Headline:** One prompt ==gets too long==

**Say:** You could write one prompt for all three. But it gets long, and each time you improve one part, you risk making another one worse.

**Show:** [dark] A prompt card growing longer; a tick on one part, a cross on another.

## Scene 6: Sort first
*Source: Why you need it*

**Headline:** First ==just sort it==

**Say:** So let the first step do nothing but sort. It puts a label on the message, and your code sends it to the prompt or agent made for that kind.

**Show:** [night] A message, the small model, a label; the signpost and its boards.

## Scene 7: A small model
*Source: Sort with a small model*

**Headline:** A small model ==is enough==

**Say:** Sorting is easy, and it has to happen for every single message, so that's a good job for a small, fast model.

**Show:** [map] A pile of messages passing the small model; the stopwatch; the large model waiting, dim.

## Scene 8: Four labels
*Source: Sort with a small model*

**Headline:** Four labels, ==and no others==

**Say:** You give it a fixed list with four labels: order, complaint, question and other. Structured outputs keep the model to those four.

**Show:** [paper] Four label cards arrive one by one; the red cookie cutter.

## Scene 9: Define them
*Source: Sort with a small model*

**Headline:** Say what each label ==means==

**Say:** Then say what each label means. Without definitions, question and other would overlap, and you'd get a different result from one time to the next.

**Show:** [blueprint] Two overlapping circles `question` and `other`; then a card with the definitions.

## Scene 10: One function each
*Source: The routes*

**Headline:** A function ==behind every label==

**Say:** In your code, every label leads to its own function. For a complaint, that function calls a larger model, because writing a good answer is harder than sorting.

**Show:** [night] Label `complaint`, thread to the laptop, thread to the large model, a reply bubble.

## Scene 11: Improve one
*Source: The routes; Recap*

**Headline:** Improve one ==without touching the rest==

**Say:** And because the routes are separate, you can work on the complaint prompt without touching anything else.

**Show:** [wood] Three prompt cards; the wrench on the complaint card; the others stay as they are.

## Scene 12: We tried it
*Source: Try it*

**Headline:** Even nonsense ==has a place==

**Say:** When we tried it, the flat whites were sorted as an order, Boxing Day as a question, and a line of random letters ended up in other.

**Show:** [paper] Three message cards with threads to their labels, one after the other.

## Scene 13: Two things at once
*Source: Try it*

**Headline:** One message, ==two problems==

**Say:** Then came a message that asked about gift cards and said the tea was cold. It got the label question, so nobody would deal with the tea.

**Show:** [dark] One card with two lines; label `question` tied to the first; the cup of tea alone with a red cross.

## Scene 14: Plan for mixed messages
*Source: Try it; Common mistakes*

**Headline:** Decide ==what wins==

**Say:** So plan for mixed messages. You could allow several labels on one message, or tell the router that a complaint always wins.

**Show:** [map] The same card with two labels; beside it the label `complaint` with a crown of place 1.

## Scene 15: An invented reason
*Source: Try it*

**Headline:** It ==invented a reason==

**Say:** The complaint about the latte did reach the right place. But the reply said the barista hadn't checked the temperature, and the model couldn't know that.

**Show:** [paper] The large model, its reply bubble; the line about the barista marked, strip `invented`.

## Scene 16: Fix one branch
*Source: Try it*

**Headline:** One rule, ==in one branch==

**Say:** That's fixed in one branch, with one more rule: don't give reasons that you don't know.

**Show:** [blueprint] The complaint instructions; the new rule arrives and is marked.

## Scene 17: No model at all
*Source: Try it*

**Headline:** Sometimes ==no model at all==

**Say:** You might think you always need a model for this. But if the form has a menu that asks what the message is about, plain code can sort it.

**Show:** [halves] Left, dark: the small model with a label. Right, paper: a form with a menu, the laptop.

## Scene 18: The answer
*Source: Recap*

**Headline:** Label, route, ==or a person==

**Say:** So how does each message reach the right place? A small model gives it a label, your code picks the route, and whatever fits nowhere goes to a person.

**Show:** [paper] The red signpost; model, laptop and staff member beside it.

## Scene 19: Next
*Source: closing line; front matter next*

**Headline:** Next: ==all at the same time==

**Say:** Next, we'll run several calls at the same time.

**Show:** [night] End card, with the red signpost.
