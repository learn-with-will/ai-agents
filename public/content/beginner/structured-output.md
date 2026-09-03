---
id: lesson-04
slug: structured-output
title: "Structured Output"
level: beginner
order: 4
duration: 18
tags:
  - structured-output
  - json-schema
  - parsing
  - validation
  - reliability
summary: "How to get reliable, typed data out of a model instead of free-form prose — why agents need it, the three ways to get it (ask-and-parse, the structured outputs format, and strict tools), the basics of JSON Schema, and the rule to always parse and validate rather than string-match."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Explain why agents need **structured output**, not just prose.
- Get JSON that matches a schema using **structured outputs** or a **strict tool**.
- Read a small **JSON Schema** and write one for your own data.
- **Parse and validate** model output instead of matching strings.

# Why It Matters

An agent's whole job is to *act* on the model's output — route to the next step, call a function with
the right arguments, store a record. That requires **data with a known shape**, not a paragraph you
have to guess your way through. If the model sometimes replies `{"total": 42}` and sometimes "The
total is about 42 dollars," your code breaks constantly. Structured output turns the model from a
chatty writer into a dependable component you can build on.

# Concept Explanation

### Why structured output

Prose is for humans; agents need fields. "Is this ticket urgent?" should come back as
`{"urgent": true}`, not "Well, it does seem fairly pressing…". Structured output lets you branch on a
boolean, look up an enum, or pass typed arguments to the next tool — reliably, every time.

### JSON Schema in one minute

Most structured-output features describe the shape you want with **JSON Schema** — a small vocabulary
for "this is an object with these fields and types":

```json
{
  "type": "object",
  "properties": {
    "sentiment": { "type": "string", "enum": ["positive", "negative", "neutral"] },
    "rating":    { "type": "integer", "minimum": 1, "maximum": 5 },
    "themes":    { "type": "array", "items": { "type": "string" } }
  },
  "required": ["sentiment", "rating", "themes"],
  "additionalProperties": false
}
```

`enum` restricts a field to a fixed set, `required` lists mandatory fields, and
`additionalProperties: false` forbids surprises. This schema *is* your contract with the model.

### Three ways to get structured output

1. **Ask and parse (fragile).** Put "reply with JSON like {...}" in the prompt and parse the reply.
   Simple, but the model may wrap it in prose or drift from the shape. Avoid as your primary method.
2. **Structured outputs (dedicated).** Constrain the response to your schema with the
   `output_config.format` request field; the SDK's `messages.parse()` helper returns the validated
   object. (This replaces the older, deprecated `output_format` parameter.)

   ```json
   {
     "model": "claude-opus-5",
     "max_tokens": 1024,
     "messages": [{ "role": "user", "content": "..." }],
     "output_config": { "format": { "type": "json_schema", "schema": { "type": "object", "...": "..." } } }
   }
   ```

3. **Strict tool use.** Define a tool with `strict: true`; the model's tool call is guaranteed to match
   your schema, and you read the typed `input`. This doubles as the mechanism you'll use for real tools
   in Lesson 5.

   ```python
   tools = [{
       "name": "record_review",
       "description": "Record the structured fields of a product review.",
       "strict": True,
       "input_schema": {
           "type": "object",
           "properties": {
               "sentiment": {"type": "string", "enum": ["positive", "negative", "neutral"]},
               "rating":    {"type": "integer", "minimum": 1, "maximum": 5},
               "themes":    {"type": "array", "items": {"type": "string"}},
           },
           "required": ["sentiment", "rating", "themes"],
           "additionalProperties": False,
       },
   }]

   resp = client.messages.create(
       model="claude-opus-5", max_tokens=1024, tools=tools,
       messages=[{"role": "user", "content": "Review: Slow shipping, but I love it. 4/5."}],
   )
   for block in resp.content:
       if block.type == "tool_use":
           data = block.input        # already a dict: {"sentiment": "positive", "rating": 4, ...}
   ```

### Always parse, never string-match

Whatever method you use, treat the output as **data**: parse it with `json.loads` / `JSON.parse` and
validate it against your schema before using it. Never pull values out with string matching or
regex — models vary JSON escaping (quotes, slashes, Unicode), and a brittle regex will silently grab
the wrong thing. If validation fails, retry or fall back; don't feed unchecked data downstream.

# Key Terminology

- **Structured output** — model output constrained to a known shape (usually JSON).
- **JSON Schema** — the vocabulary that describes that shape (types, `enum`, `required`).
- **`output_config.format`** — the request field that constrains a response to a schema.
- **Strict tool** — a tool with `strict: true`, whose call is guaranteed schema-valid.
- **`additionalProperties: false`** — schema rule that forbids fields you didn't declare.
- **Parsing** — turning the JSON text into a typed object (`json.loads` / `JSON.parse`).

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Method | Ask-and-parse from prose | Structured outputs / strict tool | Prefer the enforced methods; ask-and-parse only for throwaway prototypes. |
| Format vs tool | `output_config.format` | Strict tool | Use `format` when you just want a typed *answer*; a strict tool when the shape *is* an action's arguments. |
| On invalid data | Trust it | Validate and retry/fallback | Always validate; retry or fall back so bad data never reaches downstream code. |

# Worked Example

You want to turn free-text reviews into rows in a table. With the `record_review` strict tool above,
the input `"Shipping took forever but the headphones sound amazing. 4 stars."` yields:

```json
{ "sentiment": "positive", "rating": 4, "themes": ["shipping", "sound quality"] }
```

Your code reads `block.input` as a dict and inserts a row — no parsing of prose, no guessing. Change
the schema (add a `would_recommend` boolean) and every future result includes it. The schema is the
contract; the model fills it in.

# Real World Analogy

Structured output is the difference between a **form** and a **free-text letter**. If you ask a hundred
people to "tell me about your visit," you'll get a hundred shapes you must read one by one. If you hand
them a form with checkboxes and numbered fields, you get back rows you can total up automatically. The
schema is the form; strict/structured output is insisting people fill in the form instead of writing an
essay.

# Examples

## Example 1 — Basic: a typed answer

You need a yes/no plus a reason. A schema of `{ "urgent": boolean, "reason": string }` guarantees you
can write `if data["urgent"]:` without inspecting prose.

**Why this works:** the field types are fixed, so downstream code can branch on them safely.

## Example 2 — Real-world: a router

An email agent classifies each message into `{ "category": enum["billing","bug","sales","other"] }`.
The `category` value selects which specialized handler runs next. Because it's an enum, the value is
always one your `switch`/`match` already covers.

**Why this works:** constraining to an enum removes the "what if it says something unexpected" branch —
routing on structured output is a backbone of agent workflows (Lesson 17).

## Example 3 — Pitfall: regexing JSON out of prose

A developer prompts for JSON but parses it with a regex that grabs the first `{...}`. One day the model
writes "Here's the data: {...} — let me know if you need more," and the regex captures a nested object,
crashing the parser.

**Why this bites:** models vary their surrounding text and JSON escaping. Enforce the format and use a
real JSON parser and validator — never string surgery.

# Common Mistakes

- **Relying on ask-and-parse.** Prose-wrapped JSON drifts; use structured outputs or a strict tool.
- **Skipping validation.** Even schema-constrained output should be validated before use; retry on
  failure.
- **String-matching output.** Escaping varies between models and calls; always parse with a JSON
  parser.
- **Using the deprecated `output_format`.** The current field is `output_config.format`.

# Best Practices

- Write the **schema first** — it's the contract between your code and the model.
- Use **`enum`** and **`additionalProperties: false`** to pin values and forbid surprises.
- **Parse and validate** every result; handle failure with a retry or a safe fallback.
- Choose **structured outputs** for typed answers and a **strict tool** when the data is an action's
  arguments.

# Summary

- Agents act on **fields**, so they need structured output, not prose.
- Describe the shape with **JSON Schema**; enforce it with **`output_config.format`** or a **strict
  tool**.
- **Ask-and-parse is fragile** — prefer the enforced methods.
- Always **parse and validate**; never extract values by string matching.

# Flash Cards

Q: Why do agents need structured output instead of prose?
A: Because they act on fields — routing, calling functions, storing records — which requires data with a known, typed shape rather than free-form text.

Q: What are the two enforced ways to get schema-valid output?
A: The structured outputs feature via output_config.format (with messages.parse), and a strict tool (strict: true) whose call is guaranteed to match its input_schema.

Q: What does additionalProperties: false do in a JSON Schema?
A: It forbids any field you didn't declare, so the output can't include unexpected extra keys.

Q: Why should you never extract values from output with a regex?
A: Models vary their surrounding prose and JSON escaping (quotes, slashes, Unicode), so string matching silently grabs the wrong thing; always parse and validate.

Q: Which request field replaced the deprecated output_format?
A: output_config.format — it constrains the response to your JSON schema.

Q: When would you choose a strict tool over the plain structured-outputs format?
A: When the structured data is really the arguments to an action the agent should take, since a tool call both enforces the schema and represents the action.

# Exercises

### Easy
Write a JSON Schema for a "contact" with a required name (string), an optional email (string), and a
role that must be one of `admin`, `member`, or `guest`. Mark it `additionalProperties: false`.

### Medium
Use a strict tool (or structured outputs) to extract `{ title, author, year }` from a few messy book
descriptions. Print the parsed object and confirm the types are correct.

### Challenging
Add validation and a retry: when the parsed output is missing a required field or fails your schema,
re-request once with a corrective instruction, and fall back to a safe default if it still fails. Note
how many retries your test inputs needed.

# Further Reading

- Anthropic — *Tool use overview* (strict tools): <https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview>
- Anthropic — *Building with Claude*: <https://docs.claude.com/en/docs/build-with-claude/prompt-engineering>
- JSON Schema — *Getting started*: <https://json-schema.org/learn/getting-started-step-by-step>
- OpenAI — *Structured outputs* (for contrast): <https://platform.openai.com/docs/guides/structured-outputs>
