---
id: lesson-10
slug: retrieval-augmented-generation
title: "Retrieval-Augmented Generation (RAG)"
level: intermediate
order: 10
duration: 22
tags:
  - rag
  - retrieval
  - grounding
  - chunking
  - citations
summary: "Grounding an agent in knowledge it wasn't trained on — what retrieval-augmented generation is, the index-then-retrieve-then-generate pipeline, how chunking and top-k retrieval work, why you ground answers in retrieved text and cite sources, and the honest limit that RAG's answers are only as good as what it retrieves."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Explain what problem **RAG** solves and how the pipeline works.
- Describe **chunking**, **retrieval**, and grounding an answer in retrieved text.
- Add **citations** so answers are traceable.
- State honestly what RAG **can't** do.

# Why It Matters

A model only knows what it was trained on — not your company's handbook, last week's news, or a
customer's account. **Retrieval-augmented generation (RAG)** is the standard way to give an agent
access to that knowledge without retraining: fetch the relevant text at query time and put it in the
prompt. It's how most "chat with your docs" and knowledge-assistant agents work, and it directly
attacks hallucination by grounding answers in real sources — as long as you respect its limits.

# Concept Explanation

### The problem RAG solves

Three common gaps: the model's **knowledge cutoff** (it doesn't know recent events), **private data**
(it was never trained on your documents), and **scale** (your corpus is far too big to paste into every
prompt). RAG closes all three by retrieving *just the relevant pieces* and adding them to the context.

### The pipeline

RAG has two phases:

```text
INDEX (once, ahead of time):
   documents → split into chunks → embed each chunk → store vectors in a database

QUERY (per question):
   question → embed → find the most similar chunks → put them in the prompt → model answers
```

The retrieval step uses **embeddings** — numeric vectors where similar meaning ⇒ nearby vectors — so
"how do I reset my password?" can match a chunk titled "Account recovery," even with no shared words.
(Embeddings get their own lesson next.)

### Chunking

Documents are split into **chunks** (a few hundred tokens each) so retrieval returns focused, relevant
passages rather than whole files. Chunk too large and you waste context and dilute relevance; too small
and you cut ideas in half. Overlapping chunks slightly, and keeping natural boundaries (paragraphs,
sections), usually helps.

### Grounding and citations

Retrieval only *supplies* text; you still instruct the model to **use it**. A grounding prompt says:
"Answer using only the provided context. If the answer isn't there, say you don't know. Cite the source
of each claim." This keeps the model from wandering off the retrieved facts and makes answers
**traceable** — the user (and you) can check the cited source.

```python
context = "\n\n".join(f"[{c.id}] {c.text}" for c in retrieved_chunks)
system = (
    "Answer the question using ONLY the context below. "
    "Cite sources like [id]. If the context doesn't contain the answer, say you don't know.\n\n"
    f"{context}"
)
resp = client.messages.create(model="claude-opus-5", max_tokens=1024,
                              system=system, messages=[{"role": "user", "content": question}])
```

You can also expose retrieval as a **tool** (`search_docs(query)`) so the *agent* decides when and what
to retrieve — "agentic RAG" — instead of always retrieving once up front.

### The honest limit

RAG's answer quality is **bounded by retrieval quality**. If the right chunk isn't retrieved, the model
can't use it — and may confidently answer from the wrong chunk or its own priors. RAG **reduces**
hallucination by grounding; it does **not** eliminate it. Evaluate retrieval (did we fetch the right
passages?) separately from generation (did the model use them correctly?).

# Key Terminology

- **RAG** — retrieving relevant text at query time and adding it to the prompt before generating.
- **Chunk** — a small passage a document is split into for indexing and retrieval.
- **Embedding** — a vector representing text's meaning, used to measure similarity (Lesson 11).
- **Top-k retrieval** — fetching the *k* most similar chunks to the query.
- **Grounding** — instructing the model to answer only from the provided context.
- **Agentic RAG** — exposing retrieval as a tool the agent calls when it decides it needs to.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Knowledge access | RAG (retrieve at query time) | Stuff whole corpus in context | RAG scales and stays fresh; stuffing works only for small, static corpora. |
| Retrieval | Fixed retrieve-once | Agentic (tool the model calls) | Retrieve-once for simple Q&A; agentic when the agent needs to search iteratively. |
| Chunk size | Small | Large | Small = focused but risks cutting ideas; large = more context per hit but noisier. Tune it. |

# Worked Example

A company wants a bot that answers from its 500-page employee handbook.

```text
Index:  split the handbook into ~400-token chunks, embed each, store in a vector database.

Ask:    "How many vacation days do new employees get?"
   1. Embed the question.
   2. Retrieve the top 4 most similar chunks — including the "Paid time off" section.
   3. Prompt: "Answer using only this context, cite sources… [chunks]"
   4. Answer: "New employees accrue 15 days per year [pto-policy]."
```

The model never memorized the handbook; it answered from the retrieved passage and cited it. Change the
handbook and re-index, and the answer updates — no retraining.

# Real World Analogy

RAG is an **open-book exam**. The model is a smart student who hasn't memorized your specific textbook,
but if you let it flip to the right page during the test, it answers well. The **retriever** is the
student's skill at finding the right page quickly — and that's the catch: if they flip to the wrong
page (bad retrieval), even a brilliant student gives a wrong answer with total confidence. Good RAG is
mostly about getting the right page in front of the model.

# Examples

## Example 1 — Basic: an FAQ bot

Index a product FAQ, retrieve the closest question-answer chunk for each user query, and ground the
reply in it. Simple, cheap, and far more accurate than asking the model to recall your FAQ from
training.

**Why this works:** the answer is copied from your real FAQ text, not reconstructed from the model's
memory.

## Example 2 — Real-world: a documentation assistant with citations

A developer-docs assistant retrieves the top passages for each question and answers with inline
citations like `[api-reference#auth]`. Engineers trust it because every claim links back to a source
they can open.

**Why this works:** citations make the answer verifiable, turning "the AI said so" into "here's the
exact doc that says so."

## Example 3 — Pitfall: assuming RAG means no hallucination

A team ships a RAG bot and stops checking answers. On a question whose answer isn't in the corpus,
retrieval returns loosely related chunks and the model confidently fabricates a policy that doesn't
exist.

**Why this bites:** RAG grounds answers *when the right text is retrieved*; when it isn't, the model can
still make things up. You must instruct "say you don't know" and evaluate retrieval.

# Common Mistakes

- **Believing RAG eliminates hallucination.** It reduces it; wrong or missing retrieval still yields
  wrong answers.
- **Bad chunking.** Chunks too big or too small hurt retrieval. Tune size and keep natural boundaries.
- **No "I don't know" path.** Without it, the model answers even when the context lacks the answer.
- **Not evaluating retrieval.** If you only judge the final answer, you can't tell whether retrieval or
  generation failed.

# Best Practices

- **Ground explicitly**: "answer only from the context; say you don't know otherwise; cite sources."
- Tune **chunk size** and **k**; keep chunks on natural boundaries with slight overlap.
- **Evaluate retrieval separately** from generation (Lesson 16).
- Consider **agentic RAG** (retrieval as a tool) when one up-front fetch isn't enough.

# Summary

- **RAG** gives an agent fresh, private, or large-scale knowledge by retrieving relevant text at query
  time.
- The pipeline is **index (chunk + embed + store)** then **retrieve top-k + generate**.
- **Ground** answers in the retrieved text and **cite** sources for traceability.
- RAG's quality is **bounded by retrieval**; it reduces but doesn't eliminate hallucination.

# Flash Cards

Q: What problem does RAG solve?
A: It gives a model access to knowledge it wasn't trained on — recent events, private documents, or corpora too large for the context window — by retrieving the relevant text at query time.

Q: What are the two phases of a RAG pipeline?
A: Indexing (split documents into chunks, embed them, store the vectors) and querying (embed the question, retrieve the most similar chunks, add them to the prompt, and generate).

Q: What does "grounding" mean in RAG?
A: Instructing the model to answer using only the retrieved context, to say it doesn't know when the answer isn't there, and to cite its sources.

Q: Why doesn't RAG fully eliminate hallucination?
A: Answer quality is bounded by retrieval quality; if the right chunk isn't retrieved, the model may answer from the wrong chunk or its own priors and still be confidently wrong.

Q: Why split documents into chunks?
A: So retrieval returns focused, relevant passages rather than whole files; chunk size is tuned to avoid both diluting relevance (too big) and cutting ideas in half (too small).

Q: What is agentic RAG?
A: Exposing retrieval as a tool the agent calls when it decides it needs information, rather than always retrieving once up front — useful for iterative search.

# Exercises

### Easy
Write a grounding system prompt that tells the model to answer only from provided context, to say "I
don't know" otherwise, and to cite sources by id.

### Medium
Take a short document, split it into 3–5 chunks by paragraph, and by hand pick which chunk best answers
a sample question. Then write the grounded prompt you'd send with that chunk.

### Challenging
Design an evaluation that separately scores retrieval (was the correct chunk in the top-k?) and
generation (did the answer use it correctly and cite it?). Describe three questions whose correct
answer is *not* in your corpus and what the bot should do with them.

# Further Reading

- Anthropic Cookbook — *RAG recipes*: <https://github.com/anthropics/anthropic-cookbook>
- Anthropic — *Embeddings*: <https://docs.claude.com/en/docs/build-with-claude/embeddings>
- Anthropic — *Building effective agents* (retrieval): <https://www.anthropic.com/engineering/building-effective-agents>
- Voyage AI — *Embeddings & retrieval docs*: <https://docs.voyageai.com/>
