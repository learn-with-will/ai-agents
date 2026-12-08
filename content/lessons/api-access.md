---
slug: api-access
title: "API access"
topic: claude-api
kind: task
summary: "Get ready to call Claude from Python: a Console account, a sign-in or an API key, the anthropic package, and a spend limit before any code runs."
goal: "Sign in to the Claude API (or set an API key), install the anthropic package in a virtual environment, set a spend limit and make a first test call."
requires: [ai-agents]
api: ["ant auth login", "ANTHROPIC_API_KEY", "anthropic.Anthropic()"]
aliases: [sdk-and-environment]
tags: [setup, api-key, sdk, python, spend-limit]
related: [messages-api, a-request-that-fails, models-and-effort]
---
## Why you need it

> **Key idea:** your code needs a **credential** before Claude will answer it.

The café's assistant will be a Python program that sends requests to Claude over the internet.
Anthropic needs to know who is asking (so it can bill the right account) and needs proof that the
program is allowed to ask. In the chat app, you sign in with a browser. A program needs its own way
in, and you set that up once, on your own computer.

This lesson sets up four things: an account, a credential, the Python package, and a limit on what
the account may spend. The last one matters more than it looks: an agent sends requests in a loop,
and a bug can send far more than you expect.

## Accounts and credentials

> **Key idea:** a **Console** account pays for the API; it is separate from the Claude chat app.

> **Claude Console:** Anthropic's website for developers (`platform.claude.com`), where you manage
> billing, API keys, workspaces and limits for the Claude API.

A subscription to the Claude app doesn't cover the API: the API is billed by how much you use it.
Anthropic's pricing page says it plainly: the Claude API "has no free tier or self-serve trial, and
new accounts don't include free credits". So the first step is to buy credits on the Console's
**Billing** page.

Your code can then prove who it is in one of two ways:

| Credential | When to use it |
|---|---|
| `ant auth login` | your own computer; recommended by the docs |
| an API key | servers, or where the CLI isn't available |

> **API key:** a long secret string (it starts with `sk-ant-`) that lets code call Claude in your
> name. Anyone who has it can spend your credits.

With `ant auth login`, the `ant` command-line tool opens your browser, you sign in to the Console,
and the SDK finds that sign-in on its own. With a key, you create it on the Console's **API keys**
page; the Console shows the full key only once, so copy it straight into a safe place.

One rule from the docs decides which one is used: "If `ANTHROPIC_API_KEY` is set, the SDK and the
CLI use it and don't look for a CLI sign-in." If you switch to signing in, remove the variable.

## The SDK

> **Key idea:** the **SDK** turns a Python function call into an API request.

> **SDK (software development kit):** a library that wraps an API so you call functions instead
> of building web requests by hand. Anthropic's Python SDK is the `anthropic` package.

The SDK reads your credential, sends the request, turns the reply into Python objects, and retries
some failures for you (lesson 2.5). Version 2.18 of `anthropic` (December 2026) needs Python 3.10 or
later, and every example in this course runs on it.

## Try it

**Step 1. A project and a virtual environment.** A virtual environment keeps this project's
packages apart from the rest of your computer:

```bash
mkdir cafe-agent && cd cafe-agent
python -m venv .venv
source .venv/bin/activate        # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install anthropic
```

**Step 2a. Sign in with the CLI** (macOS with Homebrew shown; on Linux and on Windows, the docs
install the CLI from its GitHub release, on Windows inside WSL):

```bash
brew install anthropics/tap/ant
ant auth login
```

Your browser opens. Pick your organization and a workspace, and you're done.

**Step 2b. Or use an API key.** Create the key in the Console, then put it in an environment
variable, never in your code:

```bash
export ANTHROPIC_API_KEY="sk-ant-..."     # this terminal only
# Windows, for new terminals: setx ANTHROPIC_API_KEY "sk-ant-..."
```

**Step 3. A spend limit.** In the Console, open **Spend limits**. Next to your organization's
**Monthly spend limit**, click **Set limit** (or **Adjust limit**), and pick an amount you're happy
to lose to a bug. The address is:

```text
platform.claude.com/spending/spend-limits
```

When usage reaches that limit, requests fail with a 400 error. Its message starts "You have reached
your specified API usage limits" and says when access resumes.

**Step 4. A first call.** Save this file in a `cafe` folder:

```python
# cafe/hello.py
import anthropic

client = anthropic.Anthropic()
reply = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=1000,
    messages=[{"role": "user", "content": "Say hello to Corner Café in one sentence."}],
)
for block in reply.content:
    if block.type == "text":
        print(block.text)
```

Run `python cafe/hello.py`. If a greeting appears, everything works. The words are Claude's and
will differ each time, something like `Hello, Corner Café!`. `anthropic.Anthropic()` takes no
arguments: the SDK finds the sign-in or the key by itself. Lesson 2.2 explains each line of the
request.

## Keeping the key safe

> **Key idea:** treat an API key like a **password** that spends money.

- Keep it in an environment variable or a secrets manager, never in a `.py` file. Code gets copied,
  shared and pushed to GitHub; a key inside it goes along.
- Give each project its own key, so you can delete one without breaking the others.
- If a key leaks, remove it on the **API keys** page and create a new one. Hiding the old one
  doesn't help: only removing it stops others from using it.

## Common mistakes

- **Expecting free credits.** The API has no free tier; without credits, requests fail. Buy credits
  first, then set the spend limit.
- **Writing the key into the code.** `Anthropic(api_key="sk-ant-...")` works, and leaks the key the
  first time the file is shared.
- **Mixing two credentials.** An old `ANTHROPIC_API_KEY` in your shell wins over `ant auth login`.
  If calls use the wrong account, unset the variable.
- **Installing into the wrong Python.** Activate the virtual environment before `pip install` and
  before running code, or Python can't find `anthropic`.
- **Skipping the spend limit.** One looping agent can send hundreds of requests. Set the limit
  before you write the loop, not after the bill.

## Recap

- The API is billed through a Claude Console account, separate from the chat app, with no free
  tier.
- Your code proves who it is with `ant auth login` (recommended on your own computer) or an API key.
- A set `ANTHROPIC_API_KEY` always wins over the CLI sign-in.
- The `anthropic` package (Python 3.10 or later) finds the credential by itself.
- A monthly spend limit makes requests fail instead of spending more.

**You now know how to give your code access to Claude, safely.** Next, lesson 2.2 looks closely at
the request you just sent and the reply that came back.
