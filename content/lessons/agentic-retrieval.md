---
slug: agentic-retrieval
title: "Agentic retrieval"
topic: retrieval
kind: task
summary: "Give the order assistant a search_cafe_docs tool: Claude decides when to search, writes its own queries, searches again, and cites what it found."
goal: "Add a search tool to the café's agent, write rules that keep answers tied to the passages, and run searches that Claude starts, repeats and cites."
requires: [hybrid-search, the-agent-loop]
api: ["search_cafe_docs", "tool_result", "system prompt rules"]
aliases: [rag-as-an-agent-tool]
tags: [rag, agents, tool-use, retrieval]
related: [retrieval-augmented-generation, hybrid-search, wrong-answers-from-retrieval, research-agents]
---
## Why you need it

> **Key idea:** in an agent, **Claude** decides when the documents are needed.

The classic pipeline from lesson 10.1 searches before every question. For the order assistant that's
wasteful and sometimes harmful: "Two lattes, please" needs no documents, and stuffing three random
passages into the prompt only adds noise. And a customer's exact words are often a poor search
query: "Can my lad have the croissant, he's allergic to nuts?" is a long sentence about one fact.

An agent can do better, because it already chooses its own steps. Give it search as a **tool**, and
it searches only when a question needs the documents, writes a short query of its own, and searches
again if the first results don't answer.

| Classic pipeline | Search as a tool |
|---|---|
| searches before every question | searches when needed |
| uses the customer's words | writes its own query |
| one search | as many as it takes, within limits |

## The search tool

> **Key idea:** the tool's description must say the results **may not** answer the question.

The tool wraps `hybrid_search` from lesson 10.4. Its result gives each passage with its file,
section and similarity, so Claude can tell where an answer comes from:

```python
# cafe/search_docs.py (the tool)
SEARCH_TOOL: ToolParam = {
    "name": "search_cafe_docs", "strict": True,
    "description": ("Search Corner Café's own documents: FAQ, allergen sheet, catering notes. "
                    "Returns the 3 closest passages, which may not answer the question."),
    "input_schema": {"type": "object", "additionalProperties": False, "required": ["query"],
                     "properties": {"query": {"type": "string",
                                              "description": "A few words, e.g. 'croissant nuts'."}}},
}


def run_search(query: str) -> str:
    return "\n\n".join(f"[{c.source} / {c.title}] (similarity {score})\n{c.text}"
                       for score, c in hybrid_search(query))
```

"Which may not answer the question" is there on purpose. A search always returns its three closest
passages, even when none of them is relevant, and Claude should treat them as candidates, not answers.

## Rules in the system prompt

> **Key idea:** tell the agent to answer **only** from the passages, and what to do when they don't help.

Lesson 3.1's system prompt told the assistant it couldn't see allergens and must send those questions
to the staff. Now it can read the allergen sheet, so that rule is replaced by two new ones:

```python
# cafe/knowledge_assistant.py (part 1 of 2)
from anthropic.types import MessageParam, ToolResultBlockParam
from cafe.assistant import client
from cafe.limits import Limits
from cafe.prompts import SYSTEM_PROMPT
from cafe.search_docs import SEARCH_TOOL, run_search
from cafe.tools import TOOLS, run_tool

OLD_RULE = SYSTEM_PROMPT[SYSTEM_PROMPT.index("- You can't see"):SYSTEM_PROMPT.index("- You can't give")]
DOCS_RULES = """\
- For hours, milk, pick-up, payment, allergens or catering, call search_cafe_docs and
  answer only from the passages it returns. Say which document you used.
- If the passages don't answer the question, say you don't know and ask the customer
  to check with the staff. Never guess about allergens.
"""
SYSTEM = SYSTEM_PROMPT.replace(OLD_RULE, DOCS_RULES)
ALL_TOOLS = TOOLS + [SEARCH_TOOL]


def run_any(name: str, args: dict) -> str:
    return run_search(args["query"]) if name == "search_cafe_docs" else run_tool(name, args)
```

The rest of the file is the loop from lesson 5.3 with `ALL_TOOLS`, the new `SYSTEM`, and `run_any`
in place of `run_tool`. "Say which document you used" makes the answer checkable: a person reading the
chat can see whether it came from the current allergen sheet. Chapter 21 goes further with citations.

## Try it

This run uses the stand-in model that plays Claude's part from a script. The searches it asks for and
the passages they return are real: `run_search` ran on the café's documents for each one. Claude's
replies are examples of what it could say:

```python
# try_knowledge.py
from cafe.knowledge_assistant import ask

for question in ["Can I have a flat white without dairy? And is the croissant OK for my nut allergy?",
                 "Can I bring my dog inside?"]:
    print("You:", question)
    print("Café:", ask(question))
```

```text
You: Can I have a flat white without dairy? And is the croissant OK for my nut allergy?
  [tool] search_cafe_docs {'query': 'dairy-free milk for coffee'}
  [tool] search_cafe_docs {'query': 'croissant nuts'}
Café: Yes: any coffee can be made with oat milk at no extra cost (our FAQ). But the croissant isn't safe for a nut allergy: our allergen sheet of 1 December says it may contain traces of nuts. Please check with the staff.
You: Can I bring my dog inside?
  [tool] search_cafe_docs {'query': 'dogs allowed'}
  [tool] search_cafe_docs {'query': 'pets dog policy café'}
Café: I couldn't find anything about dogs in our documents, sorry. Please ask the staff at the counter.
```

The passages each search returned, from the same run:

```text
dairy-free milk for coffee:   faq.md / Milk and oat milk (0.761), catering.md / Vegan guests (0.699), allergens.md / Latte (0.697)
croissant nuts:               allergens.md / Croissant (0.83), allergens.md / Scone (0.618), allergens.md / Tea (0.579)
dogs allowed:                 faq.md / Wi-Fi and seating (0.574), allergens.md / Tea (0.568), allergens.md / Scone (0.536)
pets dog policy café:         catering.md / Delivery and pick-up (0.554), catering.md / What we offer (0.617), faq.md / Opening hours (0.59)
```

Three behaviours to notice. Two questions in one message became **two searches** in one reply, with
short queries Claude wrote, not the customer's sentence (lesson 5.2 handles the parallel calls). For
the dog, the first search found nothing relevant, so the agent **tried again** with other words. And
when the second search didn't help either, it **said so** and sent the customer to the staff instead
of stretching the Wi-Fi section into an answer.

## How many searches

> **Key idea:** searching again is useful, and it needs a **limit**.

Re-searching costs a round trip each time, and an agent that can't find something might keep trying
new phrasings. The step limit from lesson 5.3 catches that. You can also say it in the prompt ("at
most two searches per question") or in the tool's result when nothing scores well. Chapter 12 looks at
agents that go in circles in general.

## Common mistakes

- **Searching with the customer's whole message.** Long, chatty queries dilute the meaning; let the
  agent write short ones.
- **Presenting results as answers.** A search always returns something; the tool description and the
  prompt must say the passages may not answer.
- **Keeping the old "can't see allergens" rule next to the new one.** Contradicting rules confuse the
  model; replace the rule, don't add to it.
- **No limit on re-searching.** Every search is another step; the loop's limits must cover it.

## Recap

- With search as a tool, the agent decides when to search and writes its own queries.
- The tool returns passages with their source, and says they may not answer the question.
- System prompt rules: answer only from the passages, name the document, say "I don't know" otherwise.
- The agent can search several times, in parallel or one after another, within the loop's limits.
- When nothing answers, the right reply is a hand-over to the staff.

**You now know how to give the café's agent its own documents.** Next, lesson 10.6 takes apart three
ways retrieval gives a wrong answer, and how to fix each.
