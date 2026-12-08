---
slug: citations
title: "Citations"
topic: research
kind: task
summary: "Tie each claim to its source: search_result blocks for the café's own documents, citations from web search, and a code check on every quote."
goal: "Return the café's search results as citable blocks, read the citations in a reply, and check in code that every quote is really in its source."
requires: [research-agents, agentic-retrieval]
api: ["search_result", "citations", "cited_text"]
aliases: [grounding-and-citation]
tags: [citations, retrieval, research, grounding]
related: [research-agents, project-supplier-research-agent, wrong-answers-from-retrieval, llm-as-a-judge]
---
## Why you need it

> **Key idea:** an answer you can't **trace** to a source is an answer you can't check.

A customer asks whether the croissant is safe for a nut allergy. The café's agent from lesson 10.5
searches the allergen sheet and answers. But which line did the answer come from? If the agent
mixes up the croissant and the scone, nobody notices until it matters.

**Citations** fix that. A citation ties a piece of the answer to the exact passage it came from, so
a person (or code) can check it. For a research agent that writes about suppliers from web pages
(lesson 21.1), citations are the difference between a report and a rumour.

> **Citation:** a link from part of Claude's answer to the exact text in a source that supports it,
> returned by the API alongside the answer.

## Three kinds of source

> **Key idea:** the API can cite **your** documents the same way it cites the web.

| Source | How citations are turned on |
|---|---|
| Web search results | always on |
| Your search results | `search_result` blocks, citations enabled |
| Whole documents | `document` blocks, citations enabled |

For web search, the docs say "Citations are always enabled", and each one carries the page's `url`,
`title` and up to 150 characters of `cited_text`. For the café's own documents, the right shape is
the **search result block**. In the docs' words, it lets "Claude cite your own content the same way it
cites web search results". Since the café already has a search tool, its results only need a new
shape.

## The café's search, citable

> **Key idea:** return each passage as a `search_result` block with a **source** and a title.

```python
# cafe/cited_search.py (part 1 of 2)
from anthropic.types import Message, SearchResultBlockParam
from cafe.search_docs import hybrid_search

PASSAGES: dict[str, str] = {}  # source -> text, for checking quotes later


def search_cited(query: str) -> list[SearchResultBlockParam]:
    results: list[SearchResultBlockParam] = []
    for _, chunk in hybrid_search(query):
        source = f"cafe-docs://{chunk.source}#{chunk.title}"
        PASSAGES[source] = chunk.text
        results.append({"type": "search_result", "source": source, "title": chunk.title,
                        "content": [{"type": "text", "text": chunk.text}],
                        "citations": {"enabled": True}})
    return results
```

`source` can be "Any stable string", per the docs: a URL or an internal name. Here it's the file and
section, such as `cafe-docs://allergens.md#Croissant`. Citations "are disabled by default", so each
block turns them on, and the docs require all search results in a request to use the same setting.

The tool result now carries the list of blocks instead of a string:

```python
# cafe/cited_assistant.py (the tool results)
        results: list[ToolResultBlockParam] = [
            {"type": "tool_result", "tool_use_id": b.id,
             "content": search_cited(str(b.input["query"]))}
            for b in response.content if b.type == "tool_use"]
```

The rest of `cafe/cited_assistant.py` is the loop you know, with `SEARCH_TOOL` from lesson 10.5 and a
system prompt that says to answer from the café's documents only.

## Reading the citations

> **Key idea:** a cited answer comes back as several **text blocks**, each with its citations.

With citations, Claude's reply is split into text blocks. A block that draws on a source has a
`citations` list; each entry of type `search_result_location` names the `source`, the `title` and the
`cited_text` it quotes. The docs add a detail worth knowing: `cited_text` doesn't count toward output
tokens, so quoting this way is cheap.

## Checking the quotes

> **Key idea:** code can check that a quote **exists**; only judgement can check that it supports the claim.

The café keeps every passage it returned in `PASSAGES`, so it can check each quote word for word:

```python
# cafe/cited_search.py (part 2 of 2)
def check_citations(response: Message) -> list[str]:
    problems = []
    for block in response.content:
        for cite in (block.citations or []) if block.type == "text" else []:
            if cite.type != "search_result_location":
                continue
            passage = PASSAGES.get(cite.source, "")
            if " ".join(cite.cited_text.split()) not in " ".join(passage.split()):
                problems.append(f"Quote not found in {cite.source}: {cite.cited_text!r}")
    return problems
```

Spaces and line breaks are normalized first, because the passage keeps the line breaks of the file.

## Try it

This run used the course's stand-in model. The search and the check are real; Claude's reply was
scripted, including one bad citation on purpose: a claim about the scone, "cited" to the croissant
section with a quote that isn't in it. What the run printed:

```text
search results sent back: [('search_result', 'cafe-docs://allergens.md#Croissant'), ('search_result', 'cafe-docs://allergens.md#Scone'), ('search_result', 'cafe-docs://allergens.md#Tea')]
"No, please don't choose the croissant with a nut allergy. " -> []
'Our croissants now come from a bakery that also uses almonds, so they may contain traces of nuts.' -> [('search_result_location', 'cafe-docs://allergens.md#Croissant')]
' The scone is nut-free.' -> [('search_result_location', 'cafe-docs://allergens.md#Croissant')]
Quote not found in cafe-docs://allergens.md#Croissant: 'The scone is made without any nuts.'
```

The first claim is backed by a real sentence from the allergen sheet. The second is flagged: its
quote appears nowhere in the cited passage. Note what code *can't* see: whether a correct quote
supports the sentence it's attached to. "The croissant is fine" with a real quote about almonds
would pass this check. That judgement needs a person, or a judge model with a rubric (lesson 17.4).

## Citations and structured outputs

> **Key idea:** you get citations **or** a JSON schema in one request, not both.

The docs are explicit: "Citations cannot be used together with structured outputs". With citations
on and `output_config.format` set, "the API returns a 400 error." That's why the catering agent
(lesson 14.5) produced its quote as data without citations. If you need both, make two requests:
one cited answer, then one that turns it into data.

## Common mistakes

- **Trusting a citation because it exists.** Check that the quote is in the source, and that it
  supports the claim; code does the first, judgement the second.
- **Mixing settings.** All search results in a request need the same citations setting.
- **Asking for JSON and citations at once.** That's a 400 error; split it into two steps.
- **Unstable source names.** Use names that point to the same passage every time, like file and
  section, so citations can be followed later.

## Recap

- A citation ties part of an answer to the exact text that supports it.
- Web search results are always cited; your own results become citable as `search_result` blocks.
- Cited replies come as text blocks with `citations` lists holding `source`, `title` and `cited_text`.
- Code can check that each quote is really in its source; whether it supports the claim needs judgement.
- Citations and structured outputs can't share a request.

**You now know how to make an agent's answers traceable.** Next, project 21.3 puts the whole course
together in the café's supplier research agent.
