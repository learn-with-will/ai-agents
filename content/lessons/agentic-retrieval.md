---
slug: agentic-retrieval
title: "Agentic retrieval"
topic: retrieval
kind: task
summary: "Give the assistant a search tool: the model decides when to search, writes its own query, and answers only from the passages it finds."
goal: "Add a document search tool to the café's agent, write rules that tie answers to the passages, and decide when your code should search instead."
requires: [hybrid-search, the-agent-loop]
youtube: Sgz6xM7DlX8
youtubeLength: "2:42"
api: ["search_cafe_docs"]
aliases: [rag-as-an-agent-tool]
tags: [rag, agents, tool-use, retrieval]
related: [retrieval-augmented-generation, hybrid-search, wrong-answers-from-retrieval, research-agents]
---
## Why you need it

In lesson 10.1, the program searched before every question. For the order assistant that is wasteful. "Two lattes, please"
needs no documents, and three random passages in the prompt only distract the model. The customer's own words are often a poor
search query too. "Can my lad have the croissant, he's allergic to nuts?" is a long sentence about one fact.

An agent already chooses its own steps. If search is one of its tools, it can decide when to search, write a short query, and
search again if the first result doesn't help.

> **Agentic retrieval:** retrieval in which the model decides whether, when and what to search, using a search tool.

## The search tool

The tool wraps the hybrid search from lesson 10.4:

```python
# cafe/search_docs.py (part 2 of 2)
SEARCH_TOOL = tool(
    "search_cafe_docs",
    "Search Corner Café's own documents: FAQ, allergen sheet, catering notes. "
    "Returns the 3 closest passages, which may not answer the question.",
    query={"type": "string", "description": "A few words, e.g. 'croissant nuts'."})


def run_search(query: str) -> str:
    return "\n\n".join(f"[{c.source} / {c.title}] (similarity {score})\n{c.text}"
                       for score, c in hybrid_search(query))
```

Each passage comes with its file and heading, so the model can say where an answer comes from. The description warns that the
passages "may not answer the question". A search always returns its three closest passages, even if none of them fits.

## New rules

The instructions from lesson 3.1 say that the assistant can't see allergens. Now it can read the allergen sheet, so that rule
has to go. Two new ones take its place:

```python
# cafe/knowledge_assistant.py (part 1 of 2)
from typing import Any
from cafe.limits import Limits
from cafe.prompts import SYSTEM_PROMPT
from cafe.search_docs import SEARCH_TOOL, run_search
from cafe.tool_loop import run_loop
from cafe.tools import TOOLS, run_tool

OLD_RULE = SYSTEM_PROMPT[SYSTEM_PROMPT.index("- You can't see"):SYSTEM_PROMPT.index("- You can't give")]
DOCS_RULES = """\
- For hours, milk, pick-up, payment, allergens or catering, call search_cafe_docs and
  answer only from the passages it returns. Say which document you used.
- If the passages don't answer the question, say you don't know and ask the customer
  to check with the staff. Never guess about allergens.
"""
SYSTEM = SYSTEM_PROMPT.replace(OLD_RULE, DOCS_RULES)
```

The old rule is replaced, not kept next to the new ones. Two rules that contradict each other leave the choice to the model.

The rest passes the tools to the loop from lesson 9.2:

```python
# cafe/knowledge_assistant.py (part 2 of 2)
def run_any(name: str, args: dict[str, Any]) -> str:
    return run_search(args["query"]) if name == "search_cafe_docs" else run_tool(name, args)


def ask(request: str) -> str:
    return run_loop(SYSTEM, TOOLS + [SEARCH_TOOL], run_any, [request], Limits(max_seconds=120))
```

## Try it

```python
# try_knowledge.py
from cafe.knowledge_assistant import ask

for question in ["Can I have a flat white without dairy? And is the croissant OK for my nut allergy?",
                 "Can I bring my dog inside?"]:
    print("You:", question)
    print("Café:", ask(question))
```

With `qwen3:8b`:

```text
You: Can I have a flat white without dairy? And is the croissant OK for my nut allergy?
  [tool] search_cafe_docs({'query': 'flat white dairy'}) -> [allergens.md / Flat white] (similarity 0.822) [...]
  [tool] search_cafe_docs({'query': 'croissant nuts'}) -> [allergens.md / Croissant] (similarity 0.83) [...]
Café: For your flat white, we can use oat milk instead of dairy milk (contains oats, may contain gluten). The croissant contains wheat, milk, and egg, and the new bakery uses almonds, so it may have traces of nuts. For nut allergi [...]
You: Can I bring my dog inside?
  [tool] search_cafe_docs({'query': 'bring dog inside'}) -> [faq.md / Wi-Fi and seating] (similarity 0.594) [...]
Café: The documents don't mention anything about bringing dogs inside. Please check with our staff for the latest policy — they can confirm if dogs are allowed and any conditions. 🐾
```

The model wrote its own short queries. The first question needed two, and it asked for both in one message. For the dog, the search returned the section about Wi-Fi and seating, and the model saw that this didn't answer the question.

Look closely at the end of the first answer. It suggests a vegan wrap or a fruit cup to somebody with a nut allergy. No document says that these are free of nuts. The model followed the search for the croissant and then added an idea of its own. That is why allergen questions still go to the staff, with or without retrieval.

## When to search in code instead

| Your code searches every time | The model decides |
|---|---|
| nearly every question needs the documents | many messages need no documents |
| you want the same steps every time | questions vary a lot |
| the model is small and forgets to search | the model uses tools reliably |

Both can be right. A help page that answers questions about a manual can search every time. An order assistant shouldn't.

Searching again also needs a limit. An agent that finds nothing may keep trying new words. The step limit from lesson 5.3
stops it, and you can add a rule such as "search at most twice for one question".

## Common mistakes

- Presenting the results as answers. Say in the description that they may not fit.
- Keeping an old rule that contradicts the new tool.
- Not saying what to do when nothing fits. The model will then try to be helpful with what it has.
- Letting the agent search without a limit.

## Recap

- With search as a tool, the model decides when to search and writes its own query.
- The tool returns passages with their source and warns that they may not answer the question.
- Tell the model to answer only from the passages, to name the document, and to say when it doesn't know.
- If nearly every question needs a search, let your code do it.

Next, lesson 10.6 takes apart three wrong answers.

Sources, checked 22 December 2026: tool guidance at
[Google](https://ai.google.dev/gemini-api/docs/interactions/function-calling) and
[OpenAI](https://developers.openai.com/api/docs/guides/function-calling), and Anthropic on
[context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents).
