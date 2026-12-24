---
slug: a-request-that-fails
title: "A request that fails"
topic: model-apis
kind: troubleshoot
summary: "Read a failed request by its status code (400, 401, 404, 429, 500), know what the packages already retry, and catch replies that were cut off."
goal: "Tell common API errors apart by status code, fix each cause, and notice a reply that was cut off even though no error was raised."
requires: [model-requests, model-choice]
youtube: dHjfpbEc8NE
youtubeLength: "2:47"
api: ["status_code", "RateLimitError"]
aliases: []
tags: [errors, troubleshooting, retries, rate-limits, python]
related: [api-access, model-choice, resilience, loop-limits]
---
## What you see

The café's assistant stops answering, and the terminal shows a long error. Or it works all morning and
fails during the lunch rush. Or it answers with half a sentence and no error at all.

When a request fails, the provider sends back an HTTP status code. Read that first:

| Status | Usual cause |
|---|---|
| 400 | something in the request isn't accepted |
| 401 | the key is missing, wrong or expired |
| 404 | the model name is wrong or the model is retired |
| 429 | you reached a limit |
| 500 and above | a problem on the provider's side |

The packages for Gemini, OpenAI and Claude turn these into exceptions with the same names:
`BadRequestError`, `AuthenticationError`, `NotFoundError`, `RateLimitError` and `InternalServerError`. Each
has a `status_code`.

## Why it happens

**400.** The message usually names the field. Typical causes are a setting the model doesn't support, such
as an effort level it rejects, or a tool result without a matching call (chapter 4).

**401.** Often the key isn't set in the terminal you are using. A brand-new Gemini key can also take up to
a minute to work.

**404.** Compare the model name with the provider's list, letter by letter. Code from an old tutorial
often names a model that no longer exists. With Ollama, it usually means you haven't downloaded the model.

**429.** You sent too many requests or tokens in a short time, or you ran out of quota or credit. Waiting
helps in the first case only. OpenAI, for example, also uses 429 for an empty credit balance and for a
spend limit you set. So read the message.

**500 and above.** The provider has a problem or is overloaded. Your request may be fine.

**No status at all.** The request never reached a server. Your connection is down, or Ollama isn't running.

**A cut-off reply.** This one isn't an error, because the request succeeded. The reply reached a length
limit and stopped (lesson 2.2).

## How to fix it

**Let the package retry first.** All three packages repeat a request that failed with 429 or 500 and above,
waiting a little longer each time. We tested the versions used in this course with a server that always
fails:

| Package | Requests sent before it gave up |
|---|---|
| `google-genai` 3.12 | 5 |
| `openai` 3.74 | 3 |
| `anthropic` 2.24 | 3 |

A short outage is often over before your code sees it. Errors 400, 401 and 404 aren't retried, because the
same request would fail again.

**Then explain what is left.** This helper turns an error from any of the packages into one line for the
café's log:

```python
# cafe/explain_error.py
ADVICE = {
    400: "the request isn't accepted: read the message, it usually names the field",
    401: "no valid key: check the environment variable in this terminal",
    403: "the key isn't allowed to do this",
    404: "not found: compare the model name with the provider's list",
    429: "a limit was reached: slow down, or check your quota and spend limit",
}


def explain(error: Exception) -> str:
    """One line for the café's log, for errors from any of the three SDKs."""
    status = getattr(error, "status_code", None)
    if status is None:
        return f"no reply at all ({type(error).__name__}): check the connection or the server"
    if status >= 500:
        return f"{status}: the provider's side; the SDK already retried"
    return f"{status}: {ADVICE.get(status, 'read the message')}"
```

It reads `status_code` and doesn't import a provider's package, so it works with all of them.

**Handle a cut-off reply.** Check the status before you use the text. Then raise the cap, lower the
reasoning effort or ask for a shorter answer.

**Practice with a harmless error.** You can cause two real ones for free with Ollama. The script uses `OpenAIModel` from lesson 2.6, so save
that file first or come back to this after the next lesson:

```python
# try_errors.py
import openai
from cafe.explain_error import explain
from cafe.model import Model
from cafe.openai_model import OpenAIModel


def attempt(model: Model) -> None:
    try:
        print(model.reply("Be brief.", ["Hello!"], []).text)
    except Exception as error:
        print(explain(error))


local = openai.OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")
attempt(OpenAIModel("qwen3:80b", local))  # a typo in the model name
nobody = openai.OpenAI(base_url="http://localhost:9999/v1/", api_key="ollama")
attempt(OpenAIModel("qwen3:8b", nobody))  # nothing runs at this address
```

```text
404: not found: compare the model name with the provider's list
no reply at all (APIConnectionError): check the connection or the server
```

The first name has a typo, and the second address has no server. If you use a hosted model, misspell its
name to see a 404.

## Recap

- Read the status first. 400 is the request, 401 the key, 404 the model name, 429 a limit, and 500 and
  above the provider.
- No status means the request never reached a server.
- The packages retry limits and server problems on their own. They don't retry errors that would happen
  again.
- A 429 can also mean that your credit or quota is used up, and then waiting doesn't help.
- A cut-off reply raises no error, so check the status.

Next, lesson 2.6 puts the providers behind one small interface.

Sources, checked 22 December 2026: error lists from
[Gemini](https://ai.google.dev/gemini-api/docs/api-errors),
[OpenAI](https://developers.openai.com/api/docs/guides/error-codes),
[Claude](https://platform.claude.com/docs/en/api/errors) and
[Ollama](https://docs.ollama.com/api/errors).
