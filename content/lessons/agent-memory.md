---
slug: agent-memory
title: "Agent memory"
topic: memory
kind: concept
summary: "Short-term memory is the context; long-term memory lives outside it. What kinds an agent can keep, and what the café should and shouldn't remember."
goal: "Tell short-term from long-term memory, name three kinds of long-term memory, and decide what the café's assistant may remember about a customer."
requires: [context-window, long-contexts]
aliases: [memory-taxonomies]
tags: [memory, agents, privacy, context]
related: [long-term-memory, context-management, long-contexts, conversations]
---
## Why you need it

> **Key idea:** without help, every conversation with the agent starts from **nothing**.

Sam comes in every weekday and orders the same thing: two oat lattes. A barista learns that in a
week. The café's order assistant never will. Each chat is a new `messages` list, and Claude keeps
nothing between requests (lesson 2.3), so on Friday it greets Sam exactly as it did on Monday.

Remembering takes deliberate work: deciding what to keep, where to keep it, when to bring it back,
and, just as important, what never to keep at all. This lesson sorts out the ideas; lesson 9.2 writes
the code.

## Short-term and long-term

> **Key idea:** the context is **short-term** memory; anything that must last lives outside it.

Everything in the context window is what the agent remembers *right now*. Lesson 8.1 called it the
model's working memory. It's large, but it's temporary: it ends with the conversation, and lessons 8.2
and 8.3 showed why it shouldn't hold everything even while it lasts.

> **Long-term memory:** information an agent stores outside the context window, in a file or a
> database, and brings back into the context when a later task needs it.

The model itself never changes when it "remembers". Long-term memory is ordinary data that your
program saves and loads; the model only sees it when it's put back into a request. Anthropic's
engineering article on context engineering describes the pattern as "structured note-taking, or
agentic memory": the agent "regularly writes notes persisted to memory outside of the context window",
and "these notes get pulled back into the context window at later times."

## Kinds of long-term memory

> **Key idea:** memory comes in **kinds**: facts, past events and know-how.

A research paper, *Cognitive Architectures for Language Agents* (Sumers, Yao, Narasimhan and
Griffiths, 2023), borrows terms from cognitive science. It calls the agent's current state its
"working memory" and splits long-term memory into three types:

| Kind | What it stores |
|---|---|
| Semantic | "facts about the world" |
| Episodic | "experience from earlier decision cycles" |
| Procedural | the rules that decide the agent's behavior |

At the café they look like this:

- **Semantic:** "Sam's usual order is two oat lattes." "Oat milk arrives on Tuesdays."
- **Episodic:** "Last Friday the 8 a.m. rush ran out of croissants." Past events, with when they happened.
- **Procedural:** how to take an order. For a Claude agent, that's mostly the system prompt, the tool
  descriptions and your code, which you already maintain.

The kinds matter because they're kept differently. Facts change and must be *updated* (Sam switches
to tea). Events pile up and must be *summarized* or expired. Know-how changes only when you edit the
prompt or code, and should be reviewed like any other change.

## Bringing memory back

> **Key idea:** memory is useless until it's **back** in the context, at the right moment.

There are two ways to bring a memory back:

- **Your code loads it.** At the start of Sam's chat, your program looks up Sam's usual order and
  adds it to the system prompt. Simple and predictable; lesson 9.2 starts here.
- **The agent fetches it.** The agent gets a tool that reads its notes and decides when to look. This
  is the "just in time" approach from lesson 8.2, and Anthropic's **memory tool** (lesson 9.2) works
  this way: the model checks its memory folder and reads only the files it needs.

Load what's always needed for a customer (the usual order) with code. Let the agent fetch what's
sometimes useful (notes about suppliers or past problems).

## What the café should remember

> **Key idea:** remember what **helps**, with permission; never what could hurt if it's wrong or leaked.

A memory can be wrong (Sam changed their order last week), stale (a supplier changed delivery days)
or private. So each kind of fact needs a deliberate decision:

| Fact | Remember it? |
|---|---|
| A regular's usual order | yes, if they agree |
| Supplier delivery days | yes: it's the café's own data |
| Allergies or health details | no: ask at every order |
| Payment details | no |
| Anything the customer asked you to forget | no, and delete what's there |

Allergies deserve their own rule. A wrong or outdated memory there can make someone ill, so the
café's assistant never relies on memory for them; it asks, and the system prompt from lesson 3.1
already sends ingredient questions to the staff.

Being careful with people's data is also good practice in general: tell customers what you store, ask
before storing, keep only what you use, and delete it when asked. Data-protection rules differ by
country, so check the ones that apply where you operate.

> **You might think:** "The more the agent remembers, the better it gets."
>
> **Actually:** memories cost context when loaded (lesson 8.2) and can be wrong or out of date.
> Anthropic's memory tool page even advises: "Periodically delete memory files that haven't been
> accessed in a long time."

## Common mistakes

- **Expecting the model to remember on its own.** Long-term memory is data your program stores and
  loads; nothing persists inside Claude.
- **Storing everything.** More memories mean more context to load and more chances for something stale
  or private to cause harm.
- **Trusting memory for safety facts.** Allergies and similar facts must be confirmed every time.
- **Keeping memories with no way to update or delete them.** Facts change, and people can ask you to
  forget them.

## Recap

- Short-term memory is the context window; it ends with the conversation.
- Long-term memory is data stored outside the context and loaded back into it when needed.
- Three kinds: semantic (facts), episodic (past events) and procedural (how to act).
- Bring memory back by loading it in code or letting the agent fetch it with a tool.
- Remember what helps, with consent; never rely on memory for allergies, and delete on request.

**You now know what agent memory is and what the café may keep.** Next, lesson 9.2 builds it: a
regular's usual order, and Anthropic's memory tool.
