---
slug: agent-memory
title: "Agent memory"
topic: memory
kind: concept
summary: "What an agent can remember between conversations: short-term and long-term memory, three kinds of memory, and what the café should never store."
goal: "Tell short-term from long-term memory, name three kinds of long-term memory, and decide what an agent may store about a customer."
requires: [context-window, long-contexts]
youtube: bz_-OBH0MAU
youtubeLength: "2:44"
aliases: [memory-taxonomies]
tags: [memory, agents, privacy, context]
related: [long-term-memory, context-management, long-contexts, conversations]
---
## Why you need it

Sam comes in every weekday and orders two oat lattes. A barista learns that within a week. The order assistant never
does. Each chat starts with an empty list of messages, so on Friday it greets Sam exactly as it did on Monday.

To remember something, your program has to store it and bring it back. This lesson is about what to store. Lesson 9.2
writes the code.

## Short-term and long-term memory

Everything in the current conversation is the agent's short-term memory. It is limited by the context window, and it
ends with the conversation.

> **Long-term memory:** information an agent keeps outside the conversation, in a file or a database, and brings back
> when a later task needs it.

The model itself doesn't change when an agent "remembers". Your program saves some text and later puts it back into a
request. The model reads it like anything else.

## Three kinds

A research paper from 2023, [Cognitive Architectures for Language Agents](https://arxiv.org/abs/2309.02427), sorts an
agent's long-term memory into three kinds, with names borrowed from psychology:

| Kind | At the café |
|---|---|
| Semantic: facts | "Oat milk arrives on Tuesdays." |
| Episodic: past events | "Last Friday we ran out of croissants at 8." |
| Procedural: how to do things | the instructions, the tools and your code |

The difference matters because you look after each kind in its own way. A fact changes and has to be updated. Events
pile up, so you summarize or delete old ones. Procedures change when somebody edits them, and that change should be
reviewed like any other.

## Bringing it back

A stored fact helps only when it is in the conversation at the right moment. There are two ways to get it there:

- **Your code loads it.** When Sam's chat starts, the program looks up Sam's usual order and adds it to the
  instructions. This is simple and predictable.
- **The agent looks it up.** The agent has a tool that reads its notes, and it decides when to use it. This suits
  information that is needed only now and then.

Several agent SDKs come with parts for this. Google's ADK has a
[memory service](https://adk.dev/sessions/memory/) that an agent can search, and OpenAI's Agents SDK has
[sessions](https://openai.github.io/openai-agents-python/sessions/) that store the conversation. Anthropic offers a
[memory tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) with which the model manages
files in a folder of yours.

## What the café should remember

A memory can be wrong, out of date or private. So decide for each kind of fact:

| Fact | Remember it? |
|---|---|
| A regular's usual order | yes, if they agree |
| Supplier delivery days | yes, it's the café's own information |
| Allergies and health | no, ask every time |
| Payment details | no |
| Anything a customer wants forgotten | no, and delete it |

Allergies need their own rule. An outdated note there could make someone ill, so the assistant never relies on one. It
sends such questions to the staff, as the instructions from lesson 3.1 say.

Tell customers what you store, ask first, keep only what you use, and delete it when they ask. The law on personal data
differs between countries, so check the rules where you work.

> **You might think:** "The more an agent remembers, the better it gets."
>
> **Actually:** every memory you load takes up context, and some will be wrong by the time you use them. A few current
> facts beat a long history.

## Common mistakes

- Expecting the model to remember by itself. It keeps nothing. Your program does the remembering.
- Storing everything. More notes mean more to load and more that can go out of date or leak.
- Relying on memory for safety. Ask about allergies every time.
- Having no way to correct or delete a memory. Facts change, and people change their minds.

## Recap

- Short-term memory is the current conversation. Long-term memory is stored outside and loaded when needed.
- Long-term memory can hold facts, past events and procedures, and each needs different care.
- Your code can load a memory, or the agent can look it up with a tool.
- Store what helps, with permission, and never rely on memory for allergies.

Next, lesson 9.2 builds both ways: a store for regulars and notes the agent keeps itself.
