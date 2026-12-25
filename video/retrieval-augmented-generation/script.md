---
lesson: retrieval-augmented-generation
number: "10.1"
title: "Retrieval-augmented generation"
style: paper
topic: "Retrieval-augmented generation"
question: "How does a model answer from your documents?"
motif: "red binder"
next: { number: "10.2", title: "Embeddings" }
url: https://learn-with-will.github.io/ai-agents/lesson/retrieval-augmented-generation
---

# Script: Retrieval-augmented generation

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red binder is the motif: the café's own documents. The wooden drawer is the index. A yellow-topped card is a chunk. The laptop is your code; the robot head is the model.

---

## Scene 1: The question
*Source: goal*

**Headline:** How does a model answer ==from your documents?==

**Say:** How does a model answer from your documents? That's the job of retrieval-augmented generation, or RAG for short.

**Show:** [paper] The question. On the right the red binder.

## Scene 2: A question no tool answers
*Source: Why you need it*

**Headline:** Does the croissant ==contain nuts?==

**Say:** Say a customer asks your café's assistant if the croissant contains nuts. No tool answers that, and the model has never seen the café's own papers.

**Show:** [café street set] The customer and the bubble; the model with a question mark.

## Scene 3: Where the answer is
*Source: Why you need it*

**Headline:** It's in ==the café's documents==

**Say:** The answer is sitting in those papers. There's a page of common questions, an allergen sheet and some notes on catering.

**Show:** [wood] The red binder; three sheets come out: faq, allergens, catering.

## Scene 4: Guess or give up
*Source: Why you need it*

**Headline:** Without them it ==can only guess==

**Say:** Without them the model can only guess, so your program has to hand it the right part when a question needs it.

**Show:** [night] The model and a guess bubble; the laptop hands over a sheet.

## Scene 5: Paste everything
*Source: The simplest option first*

**Headline:** Short documents? ==Send them all==

**Say:** If the documents are short, just put all of them in the prompt. The café's three come to about four hundred words, so for them that's the right answer.

**Show:** [paper] Three sheets go into one prompt card; figure 400 words; tick.

## Scene 6: When it stops working
*Source: The simplest option first*

**Headline:** Too long, ==or too expensive==

**Say:** That stops working when the documents don't fit any more, or when sending them all every time costs too much for one sentence of answer.

**Show:** [wood] A pile of sheets beside the prompt card that is too small; a coin for each request.

## Scene 7: The turn
*Source: Why you need it; recap*

**Headline:** Find it, add it, ==then answer==

**Say:** With RAG, you find just the passages that match the question, and add them to the prompt before the model answers.

**Show:** [dark] Three words in a row: find, add, answer, each with a prop.

## Scene 8: Cut into chunks
*Source: How it works*

**Headline:** Once: ==split the documents==

**Say:** There are two phases, and the first one happens once, ahead of time. You split each document into small pieces called chunks.

**Show:** [blueprint] The allergen sheet, scissors, four chunk cards.

## Scene 9: Meaning as numbers
*Source: How it works*

**Headline:** Each chunk ==becomes numbers==

**Say:** Then you turn every chunk into a list of numbers that represents its meaning, and that list is called an embedding.

**Show:** [paper] A chunk card, an arrow, a strip of numbers; strip `embedding`.

## Scene 10: Into the index
*Source: How it works*

**Headline:** Stored together ==in an index==

**Say:** The chunks and their numbers go into an index, which is where your code will search.

**Show:** [wood] The wooden drawer; cards drop in; the laptop beside it.

## Scene 11: A question arrives
*Source: How it works*

**Headline:** Every question ==becomes numbers too==

**Say:** The second phase runs for every question. When the customer asks about the croissant, your code turns the question into numbers too.

**Show:** [map] The customer, the bubble, the strip of numbers.

## Scene 12: Three closest
*Source: How it works*

**Headline:** The index returns ==the closest chunks==

**Say:** The index compares the numbers and sends back the three closest chunks, with the croissant section of the allergen sheet first.

**Show:** [blueprint] The drawer; three cards come out, the croissant one marked first.

## Scene 13: Into the prompt
*Source: How it works*

**Headline:** The model reads ==only what it needs==

**Say:** Your code adds those chunks to the question, so the model reads only the passages it needs.

**Show:** [night] The prompt card with the question and three chunks; the model.

## Scene 14: The answer arrives
*Source: How it works*

**Headline:** An answer ==from the sheet==

**Say:** So now it can say that, according to the allergen sheet, the croissant may contain traces of nuts.

**Show:** [café street set] The model's bubble with the sheet beside it.

## Scene 15: Search as a tool
*Source: In an agent*

**Headline:** The model can ==decide to search==

**Say:** In an agent, search can also be a tool, and then the model decides when to use it. Two lattes needs no search, but a nut allergy does.

**Show:** [wood] Two rows: two lattes, no search; nut allergy, search.

## Scene 16: The myth
*Source: What retrieval doesn't fix*

**Headline:** Passages ==can be wrong==

**Say:** You might think a model with RAG can't make things up any more. But it answers from the passages it gets, and those can be wrong.

**Show:** [half dark / half paper] Myth `never makes things up` struck; a wrong sheet on the right.

## Scene 17: What goes wrong
*Source: What retrieval doesn't fix*

**Headline:** Nothing, the wrong one, ==or an old one==

**Say:** The search may find nothing useful, or the wrong passage, or a document that's out of date. The model can even ignore what it was given.

**Show:** [paper] A checklist of four, a cross each; the binder.

## Scene 18: I don't know
*Source: What retrieval doesn't fix; Common mistakes*

**Headline:** Let it say ==I don't know==

**Say:** So when a wrong answer could hurt someone, the assistant has to be able to say: I don't know, please ask the staff.

**Show:** [night] The model's bubble; the staff member.

## Scene 19: The answer
*Source: Recap*

**Headline:** Your code finds it, ==the model answers==

**Say:** So how does a model answer from your documents? Your code finds the passages that match the question, and the model answers from those.

**Show:** [paper] Red binder, one card, the model, threads between them.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==text into numbers==

**Say:** In the next lesson, you'll see how embeddings turn text into numbers.

**Show:** [night] End card, with the red binder.
