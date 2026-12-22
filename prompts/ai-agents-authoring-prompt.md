# AI Agents Learn: authoring guide

Every lesson and quiz question follows this guide. Facts were checked on **22 December 2026**.

## What the course is

- It teaches how AI agents work with **any** model. Gemini, Ollama, OpenAI and Claude appear side by
  side, in that order, wherever their code or names differ. None of them is the default.
- The agents use the course's own interface, `cafe/model.py`. A provider is named only where its
  behavior, price or documentation matters.
- `python revamp/check_general.py` reports a lesson in which one provider takes most of the mentions.

## Truth

- Every claim about a provider, product, standard or paper has an official source, linked in the
  lesson. Leave out what you can't source.
- No invented terms. If sources define a word differently, say so. If a list or a name is the course's
  own, say that too.
- Facts that change (models, prices, limits, beta status) carry a date and are listed in
  `revamp/facts.json`. Check them again before you edit a lesson that uses them.
- Example replies are real runs of a local model. Show mistakes and explain them. If something was
  scripted or not run, say so.
- Quote at most one short sentence from any source.

## Language

- For beginners who can read a little Python. Explain a term where it first appears, or point to the
  lesson that does.
- Plain, natural English: short sentences, everyday words, "you" for the reader. No long dashes, no
  slogans, no "You now know" endings, no bold labels as decoration.
- "Key idea" and "You might think" only where they tell the reader something new.
- After writing, read the text once for style and once more against the sources.

## Format

- Guided format of the shared course shell. Edit `revamp/outline.json`, `revamp/quiz/*.json` and
  `revamp/glossary/*.json`, then run `python revamp/build.py`. It writes the generated files. Old lesson
  addresses stay in `aliases`.
- Front matter: `slug`, `title` (a noun), `topic`, `kind`, `summary` and `goal` (at most 160
  characters), `requires`, `api`, `aliases`, `tags`, `related`.
- Sections: a concept has "Why you need it", topic headings, "Common mistakes" and "Recap". A task also
  has "Try it". A project has "What you'll build", "Steps", "Check your work" and "Recap". A lesson about a
  problem has "What you see", "Why it happens", "How to fix it" and "Recap".
- Code blocks have at most 25 lines, and the first line names the file. Tables have at most 3 short
  columns, so that they fit on a phone.

## Running example

Corner Café's order assistant (project 5.5), catering agent (14.5) and supplier research agent (21.3).
All code is in `revamp/code/cafe/` and is copied into the lessons with `python revamp/sync_code.py`.
