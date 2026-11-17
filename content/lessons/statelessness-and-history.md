---
slug: statelessness-and-history
title: "Stateless Models and Resending History"
topic: context-and-memory
kind: technique
summary: "Manage conversational working memory in stateless API architectures by maintaining and resending full execution transcripts."
tags: [context, statelessness, transcripts, history]
related: [context-window-mechanics, context-bloat-and-degradation, context-management-tactics]
---
> **In one line:** Because models have no persistent server memory, the client application must maintain and resend the complete message transcript on every call.

## The idea

A fundamental architectural reality of LLM APIs is that the server forgets everything the microsecond it finishes sending an HTTP response. There is no session cookie, server thread, or cached state held on the inference cluster on your behalf.

An agent's **working memory** is entirely an illusion created by the client software. When an agent appears to remember what happened three steps ago, it is only because your client program collected that previous output, stored it in a local array, and transmitted it back to the API on the current turn.

| Illusion vs. Reality | What It Looks Like | What Is Actually Happening |
|---|---|---|
| **Conversational Memory** | The model remembers previous turns | The client resends the entire history array |
| **Tool Learning** | The model learned from a tool error | The client sent the error inside a `tool_result` |
| **Ongoing Investigation** | The model is working through a problem | The client executes a loop, feeding history back |

## See it

Maintaining the client-side transcript array throughout an investigation:

```python
class AgentSession:
    def __init__(self, client, system_prompt: str):
        self.client = client
        self.system = system_prompt
        self.transcript = []

    def send_user_message(self, text: str) -> str:
        self.transcript.append({"role": "user", "content": text})
        response = self.client.messages.create(
            model="claude-opus-5",
            max_tokens=1024,
            system=self.system,
            messages=self.transcript
        )
        # Store model reply so it exists for future turns
        self.transcript.append({"role": "assistant", "content": response.content})
        return response.content[0].text
```

## Go deeper

Because the client owns the transcript, the client has complete authority over what the model perceives. You can edit past tool errors, compact repetitive log outputs, or insert synthetic observations to guide the model. The model only knows what exists in the current request's `messages` array.

> **Note:** If your client crashes and loses the in-memory transcript array, the agent's entire working memory vanishes permanently unless persisted to an external database.

## Watch out

- Believing the API holds session state between requests; omitting history causes total context loss.
- Mutating historical messages in ways that violate role alternation, which results in API validation rejections.

## Remember

- Model APIs are strictly stateless; the client maintains all working memory in a transcript array.
- Every request retransmits the full chronological history of user and assistant interactions.
- Persist the transcript array to external storage if your agent needs to survive process restarts.
