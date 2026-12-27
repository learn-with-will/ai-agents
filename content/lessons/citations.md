---
slug: citations
title: "Citations"
topic: research
kind: task
summary: "Tie each statement to its source: ask for exact quotes in a fixed form, check them in code, and compare this with the providers' citations."
goal: "Get an answer in which every statement has a source and a quote, and check in code that each quote is really in its source."
requires: [research-agents, agentic-retrieval]
youtube: 0cpmGXNc730
youtubeLength: "2:38"
api: ["CitedAnswer", "check_quotes"]
aliases: [grounding-and-citation]
tags: [citations, sources, research, structured-outputs]
related: [research-agents, project-supplier-research-agent, wrong-answers-from-retrieval, llm-as-a-judge]
---
## Why you need it

A customer asks whether the croissant is safe with a nut allergy. The assistant finds the allergen sheet and answers. Did it read the line about the croissant or the one about the scone? If you can't see where a statement comes from, you can't check it.

> **Citation:** a link from a statement to the place in a source that supports it.

## Ask for quotes

A request can ask for each statement together with its source and the exact words that support it. Structured outputs give this a fixed form:

```python
# cafe/cited.py (part 1 of 2)
from pydantic import BaseModel, ConfigDict, Field
from cafe.llm import parse


class Claim(BaseModel):
    model_config = ConfigDict(extra="forbid")
    statement: str = Field(description="One fact, in your own words.")
    source: str = Field(description="The source's name, exactly as given.")
    quote: str = Field(description="The words in the source that show it, copied exactly.")


class CitedAnswer(BaseModel):
    model_config = ConfigDict(extra="forbid")
    claims: list[Claim]
    not_found: list[str] = Field(description="Parts of the question the sources don't answer.")


def answer_with_sources(question: str, sources: dict[str, str]) -> CitedAnswer:
    text = "\n\n".join(f'<source name="{name}">\n{body}\n</source>' for name, body in sources.items())
    return parse(f"{text}\n\nQuestion: {question}", CitedAnswer,
                 "Answer only from the sources. Every claim needs an exact quote.")
```

`not_found` gives the model a place for the parts that the sources don't answer. Without it, a model is more likely to fill the gap.

This works with every provider and with any kind of source: the café's documents, a web page, a saved email.

## Check the quotes

The model copies the quote, and it can make mistakes or make something up. Code can find out, because it has the source:

```python
# cafe/cited.py (part 2 of 2)
def check_quotes(answer: CitedAnswer, sources: dict[str, str]) -> tuple[list[Claim], list[str]]:
    """The claims whose quote is really in the source, and what is wrong with the others."""
    good, problems = [], []
    for claim in answer.claims:
        body = " ".join(sources.get(claim.source, "").split()).lower()
        if claim.quote and " ".join(claim.quote.split()).lower() in body:
            good.append(claim)
        else:
            problems.append(f"no such quote in {claim.source!r}: {claim.quote!r}")
    return good, problems
```

It ignores line breaks and capital letters, and otherwise the words have to match. A statement without a real quote is left out.

Code can't tell whether the quote supports the statement. "The croissant is safe" with a real quote about almonds would pass. For that, you need a person or a judge (lesson 17.4).

## Try it

The script searches the café's documents, asks for a cited answer and checks it. At the end, it tests the check with a statement we made up:

```python
# try_cited.py
from cafe.cited import CitedAnswer, Claim, answer_with_sources, check_quotes
from cafe.search_docs import hybrid_search

question = "Is the croissant safe for a nut allergy, and what does it cost?"
sources = {f"{c.source} / {c.title}": c.text for _, c in hybrid_search(question)}
answer = answer_with_sources(question, sources)
good, problems = check_quotes(answer, sources)
for claim in good:
    print(f"- {claim.statement}\n  [{claim.source}] \"{claim.quote}\"")
print("not found:", answer.not_found)
print("problems:", problems)

invented = Claim(statement="The scone is nut-free.", source="allergens.md / Scone",
                 quote="Made without any nuts.")
print("invented:", check_quotes(CitedAnswer(claims=[invented], not_found=[]), sources)[1])
```

With `qwen3:8b`:

```text
- The croissant is not safe for a nut allergy.
  [allergens.md / Croissant] "Since December 2026 our croissants come from a new bakery that also uses almonds, so they may contain traces of nuts."
not found: []
problems: ["no such quote in 'none': 'No information about cost is provided in any of the sources.'"]
invented: ["no such quote in 'allergens.md / Scone': 'Made without any nuts.'"]
```

The statement about nuts is backed by a real quote from the right section. The model handled the price badly. The allergen sheet doesn't contain it, so it belongs under "not found". Instead, the model wrote a statement with a sentence of its own as the quote. The check found no such quote and left the statement out. The last line shows the same for the statement we made up.

## Citations from the provider

Some providers can add citations to an answer for you:

| Provider | What it can cite |
|---|---|
| Gemini | [web search](https://ai.google.dev/gemini-api/docs/google-search) and [file search](https://ai.google.dev/gemini-api/docs/file-search) results |
| OpenAI | [web search](https://developers.openai.com/api/docs/guides/tools-web-search) and [file search](https://developers.openai.com/api/docs/guides/tools-file-search) results |
| Claude | web search results and [documents you send](https://platform.claude.com/docs/en/build-with-claude/citations) |

They mark which part of the answer belongs to which source. That is more convenient than our version. It is also different at each provider, and some combinations don't work. Claude, for example, doesn't allow its citations together with structured outputs. If you show web results to users, the providers' rules for displaying the links apply.

Even with these features, a citation shows only where a statement is supposed to come from. Open some of them and compare.

## Common mistakes

- Trusting a statement because it has a citation.
- Asking for sources without asking for quotes. A name alone is hard to check.
- Leaving out the place for "not found".
- Sources without fixed names. Use the file and the heading, or the address of the page.
- Removing a wrong citation and keeping the statement.

## Recap

- A citation connects a statement with the place that supports it.
- Ask for the statement, the source and an exact quote, in a fixed form.
- Code can check whether the quote is really there. Whether it supports the statement needs judgment.
- Some providers add citations themselves, each in its own way.
- Give the model a place to say what it didn't find.

Next, project 21.3 brings the whole course together.
