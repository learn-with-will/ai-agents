---
slug: api-access
title: "API access"
topic: model-apis
kind: task
summary: "Choose how to reach a model: Gemini's free tier, a free local model with Ollama, OpenAI or Claude. Then set up a key and a spend limit."
goal: "Pick a provider, install its Python package, keep the API key out of your code, set a spend limit and make a first test call."
requires: [ai-agents]
youtube: 75Ci4-eqUjY
youtubeLength: "2:41"
api: ["GEMINI_API_KEY", "OPENAI_API_KEY", "ANTHROPIC_API_KEY"]
aliases: [sdk-and-environment]
tags: [setup, api-key, sdk, python, ollama]
related: [model-requests, a-request-that-fails, model-choice]
---
## Why you need it

The café's assistant will be a Python program that sends requests to a model. First you need a model your
program is allowed to call. You can use one that a company hosts, with an account and a key, or run one on
your own computer.

This course works with four options. Pick one now. The code from lesson 2.6 on lets you switch with a
single setting.

## Four options

| Option | Cost to start |
|---|---|
| Gemini (Google) | free tier, with limits |
| Ollama (your computer) | free, needs a capable machine |
| OpenAI | pay for what you use |
| Claude (Anthropic) | pay for what you use |

**Gemini** has a [free tier](https://ai.google.dev/gemini-api/docs/pricing) for some models, including
the one in this course. On the free tier, Google may use what you send to improve its products, and
[people may read it](https://ai.google.dev/gemini-api/terms). Don't send customer data or anything
private.

**Ollama** is a free program that runs open models on your computer. Nothing you send leaves it. You need
about 4 GB for the program and 5 GB for `qwen3:8b`, the model used here. A graphics card with 8 GB of
memory runs it comfortably. Without one it still works, but slowly. A model this size also makes more
mistakes than a large hosted one, and you'll see some of them in this course.

**OpenAI** and **Claude** charge by the token. A ChatGPT or Claude subscription is separate from API use,
although some Claude plans include
[monthly API credits](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers).

> **API key:** a long secret string that lets a program use an account. Anyone who has it can spend your
> money.

## Try it

**Step 1. A project folder.** You need Python 3.11 or later. A virtual environment keeps this project's
packages apart from the rest of your computer:

```bash
mkdir cafe-agent && cd cafe-agent
python -m venv .venv
source .venv/bin/activate        # Windows PowerShell: .venv\Scripts\Activate.ps1
```

**Step 2. The package and the key.** Follow the line for your option:

```bash
pip install google-genai && export GEMINI_API_KEY="..."      # Gemini
pip install openai && ollama pull qwen3:8b                   # Ollama
pip install openai && export OPENAI_API_KEY="..."            # OpenAI
pip install anthropic && export ANTHROPIC_API_KEY="..."      # Claude
```

`export` lasts for the current terminal. In PowerShell, write `$env:GEMINI_API_KEY = "..."`. You create
the key on the provider's website: [Google AI Studio](https://aistudio.google.com/apikey),
[OpenAI](https://platform.openai.com/api-keys) or the
[Claude Console](https://platform.claude.com/docs/en/get-api-key). For Ollama, install the program from
[ollama.com](https://ollama.com/download) first. It needs no key.

**Step 3. A spend limit.** Skip this if you use Ollama or stay on Gemini's free tier. An agent sends
requests in a loop, so a bug can send far more than you planned. Set a monthly limit before you write
the loop: in AI Studio on the [Spend page](https://aistudio.google.com/spend), in OpenAI's
[limits settings](https://platform.openai.com/settings/organization/limits) or in the Claude Console under
[Spend limits](https://platform.claude.com/spending/spend-limits). Google warns that its count can lag, so
you may go a little over.

**Step 4. A first call.** Save the file for your option:

```python
# cafe/hello_gemini.py
from google import genai

client = genai.Client()  # reads GEMINI_API_KEY
reply = client.interactions.create(model="gemini-helium", input="Say hello to Corner Café.")
print(reply.output_text)
```

```python
# cafe/hello_ollama.py
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")  # key is ignored
reply = client.responses.create(model="qwen3:8b", input="Say hello to Corner Café.")
print(reply.output_text)
```

```python
# cafe/hello_openai.py
from openai import OpenAI

client = OpenAI()  # reads OPENAI_API_KEY
reply = client.responses.create(model="gpt-6.2-sol", input="Say hello to Corner Café.")
print(reply.output_text)
```

```python
# cafe/hello_claude.py
import anthropic

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY
reply = client.messages.create(
    model="claude-opus-5-6", max_tokens=16000,
    messages=[{"role": "user", "content": "Say hello to Corner Café."}],
)
print("".join(block.text for block in reply.content if block.type == "text"))
```

Run it with `python cafe/hello_ollama.py`, or the name you saved. A greeting means everything works. The
packages find the key in the environment by themselves. Ollama's package needs some text in `api_key`, but
Ollama ignores it. Lesson 2.2 goes through the request itself.

## Room for longer conversations

This step is only for Ollama. On a computer with less than 24 GB of graphics memory, Ollama gives a model
room for about 4,000 tokens, which an agent fills quickly. Raise the context length in the app's settings.
Ollama's docs recommend 64,000 tokens for agents, but more room needs more memory. On an 8 GB card, we
used 16,384 for this course. Chapter 8 explains what this limit does.

## Keeping a key safe

- Keep it in an environment variable, never in a `.py` file. Code gets shared and pushed to GitHub, and a
  key inside goes along.
- Use a separate key for each project, so you can delete one without breaking the others.
- If a key leaks, delete it on the provider's website and create a new one. Removing it from your code
  isn't enough, because someone may already have copied it.

## Common mistakes

- Sending private data on a free tier. Read what the provider may do with it first.
- Installing into the wrong Python. Activate the virtual environment before `pip install` and before you
  run code.
- Setting the key in one terminal and running the code in another. `export` and `$env:` don't carry over.
- Putting off the spend limit until after the first bill.

## Recap

- You can call a hosted model with an API key or run an open model yourself with Ollama.
- Gemini has a free tier, but Google may use that data. Ollama is free and private, but needs a capable
  computer. OpenAI and Claude charge by the token.
- Keep keys in environment variables, one per project.
- Set a spend limit before you write a loop.

Next, lesson 2.2 looks at what goes into a request and what comes back.

Sources, checked 22 December 2026: [Gemini API keys](https://ai.google.dev/gemini-api/docs/api-key) and
[billing](https://ai.google.dev/gemini-api/docs/billing),
[Ollama on Windows](https://docs.ollama.com/windows) and
[context length](https://docs.ollama.com/context-length),
[OpenAI quickstart](https://developers.openai.com/api/docs/quickstart),
[Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing).
