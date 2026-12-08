---
slug: a-request-that-fails
title: "A request that fails"
topic: claude-api
kind: troubleshoot
summary: "Read Claude API errors by status code (401, 400, 404, 429, 529), know what the SDK already retries, and catch replies cut off at max_tokens."
goal: "Tell the common Claude API errors apart by status and SDK exception, fix each cause, and handle a reply that stopped at max_tokens."
requires: [messages-api, models-and-effort]
api: ["anthropic.APIStatusError", "max_retries", "stop_reason"]
aliases: []
tags: [errors, troubleshooting, retries, rate-limits, python]
related: [api-access, models-and-effort, resilience, loop-limits]
---
## What you see

The café's assistant stops answering, and the terminal shows a long traceback ending in a line
that starts `anthropic.NotFoundError: 404` and ends with the error's `type`. Or it answers with half a sentence. Or it works
all morning and fails at the lunch rush.

Every failed request comes back with an HTTP status code, and the Python SDK turns each status into
its own exception class. The status is the first thing to read:

| Status, SDK exception | Usual cause |
|---|---|
| 401 `AuthenticationError` | no credential, or a bad or expired key |
| 400 `BadRequestError` | something in the request isn't accepted |
| 404 `NotFoundError` | a wrong or retired model ID |
| 429 `RateLimitError` | too many requests, or the spend cap |
| 529 `OverloadedError` | the API is busy for everyone |
| 500 `InternalServerError` | a problem on Anthropic's side |

The reply that stops halfway raises no error at all: the request succeeded, and `stop_reason` is
`"max_tokens"`.

## Why it happens

**401: the credential.** The docs list a key that is "malformed, revoked, or expired". Often no
credential is found at all: the terminal wasn't signed in, or the virtual environment was started in
a shell without `ANTHROPIC_API_KEY`.

**400: the request.** The docs describe it as "an issue with the format or content of your
request". In this course you'll meet several: a parameter the model rejects (thinking turned off on
Opus 5.5, lesson 2.4), a tool result in the wrong place (lesson 5.1), a final assistant message
used as a prefill. One 400 isn't about the request: reaching a spend limit you set yourself returns
400 with a message starting "You have reached your specified API usage limits".

**404: the model.** A typo in the model ID gives 404, and so does a retired model: the deprecations
page says that once a model is retired, "the Messages API returns a 404 `not_found_error`". Code
copied from an older tutorial with `claude-3-5-sonnet-20241022` (retired 28 October 2025) fails
exactly like this.

**429: limits.** Your organization has limits on requests and tokens per minute. The docs also
mention a "sharp increase in usage", such as many requests at once, and the monthly spend cap of
your usage tier. A spend-cap 429 keeps failing until access resumes.

**529 and 500: Anthropic's side.** 529 means "the API is temporarily overloaded", which "can occur
when the API experiences high traffic across all users". Nothing in your request is wrong.

**`max_tokens`: the cap.** The reply needed more tokens than `max_tokens` allowed, thinking
included, so it was cut off.

## How to fix it

**Let the SDK retry first.** You don't need a retry loop for the busy cases. The errors page says:
"By default, the SDK retries a failed request up to two times (three attempts in all)". It retries
connection errors, timeouts and the statuses 408, 409, 429 and 500 and above. Between attempts it
waits as long as the `retry-after` header says, or backs off from 0.5 to 8 seconds. So a 529 at lunchtime is often
gone before your code sees it. Change the count with `anthropic.Anthropic(max_retries=4)`.

**Then catch what's left**, most specific first. The SDK's classes form a family:
`OverloadedError` is a kind of `InternalServerError`, and every status error is an
`APIStatusError`. This helper turns each failure into a message the café can act on:

```python
# cafe/safe_ask.py
import anthropic

client = anthropic.Anthropic()


def safe_ask(question: str, model: str = "claude-opus-5-5") -> str:
    try:
        reply = client.messages.create(
            model=model, max_tokens=16000,
            messages=[{"role": "user", "content": question}],
        )
    except anthropic.NotFoundError:
        return f"404: check the model ID '{model}'"
    except anthropic.AuthenticationError:
        return "401: sign in again or check ANTHROPIC_API_KEY"
    except anthropic.RateLimitError:
        return "429: too many requests (or the spend cap); try again later"
    except anthropic.InternalServerError as e:
        return f"{e.status_code}: Anthropic's side; the SDK already retried"
    except anthropic.APIConnectionError:
        return "no connection to the API"
    if reply.stop_reason == "max_tokens":
        return "The reply was cut off: raise max_tokens."
    return "".join(b.text for b in reply.content if b.type == "text")
```

`BadRequestError` isn't caught on purpose: a 400 means the code is wrong, and the traceback with the
API's message is the fastest way to fix it.

This course tested the helper against a stand-in for the API that answered with a 404, then two
529s, then a reply, then a reply cut off at `max_tokens`. The output below is real:

```text
1: 404: check the model ID 'claude-3-5-sonnet-20241022'
2: We open at 7:30. (requests so far: 4, 1.3 s)
3: The reply was cut off: raise max_tokens.
4: TypeError: Messages.create() got an unexpected keyword argument 'temperature'
```

Line 2 shows the retries: the two 529s never reached `safe_ask`; the SDK waited about a second in
all, tried again and got the answer on the third attempt. Line 4 is old tutorial code that passes
`temperature`: the current SDK refuses it before anything is sent (lesson 2.4).

**Fixes, by status:**

- **401:** run `ant auth login` again, or check that `ANTHROPIC_API_KEY` is set in *this*
  terminal; create a new key if the old one expired.
- **400:** read the message; it names the field. Remove settings the model rejects.
- **404:** compare the model ID with the models overview, letter by letter.
- **429:** slow down (fewer requests at once), wait, or check the spend cap in the Console.
- **529/500:** wait and try again later; the SDK has already retried twice.
- **`max_tokens`:** raise the cap, or ask for a shorter answer.

## Recap

- Read the status first: 401 is the credential, 400 the request, 404 the model ID, 429 limits,
  529 and 500 Anthropic's side.
- Each status has its own SDK exception; catch specific ones first.
- The SDK retries 408, 409, 429 and 5xx errors twice by default, with backoff.
- A retired model ID fails with 404.
- A reply with `stop_reason` `"max_tokens"` was cut off, even though no error was raised.

**You now know how to read a failed request and what to do about it.** Next, chapter 3 writes the
system prompt that tells the café's assistant what its job is.
