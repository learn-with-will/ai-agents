---
lesson: embeddings
number: "10.2"
title: "Embeddings"
style: paper
topic: "Embeddings"
question: "How can numbers show what a sentence means?"
motif: "red compass"
next: { number: "10.3", title: "Chunks and indexes" }
url: https://learn-with-will.github.io/ai-agents/lesson/embeddings
---

# Script: Embeddings

Every scene has a **Headline** (8 words or fewer, one `==marked==` part), **Say** (the narration) and
**Show** (`[ground]` what is there, then what arrives on which words). Every claim comes from the lesson
text; the source section is noted on each scene.

Cast: the red compass is the motif: a meaning is a direction, and two needles close together are two texts that mean nearly the same. The gear is the embedding model.

---

## Scene 1: The question
*Source: goal*

**Headline:** How can numbers show ==what a sentence means?==

**Say:** How can numbers show what a sentence means? They're called embeddings, and with them a program can search by meaning.

**Show:** [paper] The question. On the right the red compass.

## Scene 2: Two sentences
*Source: Why you need it*

**Headline:** The same thing, ==in different words==

**Say:** A customer asks if they can get their coffee with oat milk. Your FAQ says every coffee can be made with whole milk, skimmed milk or oat milk.

**Show:** [café street set] The customer's bubble; the FAQ card.

## Scene 3: Few shared words
*Source: Why you need it*

**Headline:** They share ==only a few words==

**Say:** Those two share only a few words, but they're about the same thing, so a program needs some way to compare meanings.

**Show:** [wood] Both sentences as slips; the few shared words marked; strip `same topic`.

## Scene 4: Dairy-free
*Source: Why you need it*

**Headline:** Try searching ==for dairy-free==

**Say:** And if the customer had written dairy-free, a search for that word would find nothing at all.

**Show:** [night] A search box types `dairy-free`; an empty dashed place `nothing found`.

## Scene 5: An embedding
*Source: How it works*

**Headline:** Text in, ==numbers out==

**Say:** So you give the text to an embedding model. It does a single job, which is to read a text and return a list of numbers.

**Show:** [blueprint] The sentence, the gear, the strip of numbers.

## Scene 6: Always the same length
*Source: How it works*

**Headline:** Always ==384 numbers==

**Say:** The model in this lesson always returns three hundred and eighty-four of them, whether you give it three words or a whole paragraph.

**Show:** [paper] A short slip and a long slip, both lead to the figure 384.

## Scene 7: No single number
*Source: How it works*

**Headline:** No number ==means milk==

**Say:** None of those numbers stands for milk on its own, because the meaning is spread over all of them.

**Show:** [wood] The strip of numbers; a ring that finds no `milk`; the whole strip marked.

## Scene 8: Directions
*Source: How it works*

**Headline:** A list of numbers ==is a direction==

**Say:** You can think of the list as an arrow that points somewhere, and texts with similar meanings point in nearly the same direction.

**Show:** [dark] The compass; the red needle, then a blue needle close beside it.

## Scene 9: Cosine similarity
*Source: How it works*

**Headline:** How closely ==do they agree?==

**Say:** Cosine similarity measures how closely two of those arrows agree. It's one when they point the same way, and lower when they don't.

**Show:** [blueprint] Two compasses: needles together `1`, needles apart `lower`.

## Scene 10: Trying it
*Source: Try it*

**Headline:** One question, ==four sentences==

**Say:** We tried it with that oat milk question and four sentences from the FAQ, using a small free model that runs on your own computer.

**Show:** [map] The laptop, the question, four sentence cards.

## Scene 11: The winners
*Source: Try it*

**Headline:** Oat milk ==comes first==

**Say:** The two sentences about oat milk came out on top, which is just what you'd hope for.

**Show:** [paper] The ranking card, two rows marked.

## Scene 12: The odd score
*Source: Try it*

**Headline:** Payment ==still scores 0.445==

**Say:** But look further down. The sentence about paying by card has nothing to do with oat milk, and it still scored zero point four four five.

**Show:** [night] The payment card and the figure 0.445.

## Scene 13: Not a percentage
*Source: Try it; Common mistakes*

**Headline:** A score is ==not a percentage==

**Say:** So don't read a score of zero point seven as seventy percent relevant. It only tells you something next to other scores from the same model.

**Show:** [half dark / half paper] `70% relevant` struck; a ranking of three scores.

## Scene 14: Two maps
*Source: One model for both sides*

**Headline:** Every model ==has its own map==

**Say:** There's a trap here too. Every embedding model arranges meanings in its own way, so numbers from two different models can't be compared.

**Show:** [map] Two compasses in different colours, each turned its own way; a cross between them.

## Scene 15: Use one model
*Source: One model for both sides*

**Headline:** The same model ==on both sides==

**Say:** You'd still get a score, but it wouldn't mean anything. So use the same model for the documents and for the questions.

**Show:** [blueprint] Documents and question both lead to the same gear; tick.

## Scene 16: If you switch
*Source: One model for both sides; Common mistakes*

**Headline:** New model? ==Embed everything again==

**Say:** If you ever switch models, embed all your documents again. Otherwise do it once and store the result, so you don't repeat it for every question.

**Show:** [wood] The gear changes; the binder goes through again; the drawer keeps the result.

## Scene 17: Any answer model
*Source: Where embeddings come from*

**Headline:** It's not ==the model that answers==

**Say:** This model is separate from the one that writes the answers, so you can combine any two you like.

**Show:** [paper] The gear and the robot head side by side; strip `any two`.

## Scene 18: Exact words
*Source: Common mistakes*

**Headline:** Exact words ==may rank low==

**Say:** It does have a weak spot. An exact product code or a rare word may rank low, and we'll deal with that in a later lesson.

**Show:** [night] A tag with a code at the bottom of a ranking.

## Scene 19: The answer
*Source: Recap*

**Headline:** Similar meanings, ==similar numbers==

**Say:** So how can numbers show what a sentence means? A model gives similar meanings similar lists of numbers, and then you compare the lists.

**Show:** [paper] The compass with two needles; two slips; strip `close together`.

## Scene 20: Next
*Source: closing line; front matter next*

**Headline:** Next: ==cutting up the documents==

**Say:** In the next lesson, we'll split the café's documents and search them.

**Show:** [night] End card, with the red compass.
