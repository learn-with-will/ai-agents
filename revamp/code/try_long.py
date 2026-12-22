# try_long.py
from cafe.config import get_model

FILLER = "On day {n}, the café served its usual customers and nothing special happened.\n"
FACT = "On day {n}, a parrot named Olaf knocked over the milk.\n"
QUESTION = "\nOn which day did a parrot knock over the milk? Answer with the number only."
model = get_model()
for size in (100, 400):
    for name, day in (("start", 3), ("middle", size // 2), ("end", size - 3)):
        text = "".join((FACT if n == day else FILLER).format(n=n) for n in range(1, size + 1))
        reply = model.reply("Answer from the text.", [text + QUESTION], [])
        print(f"{reply.input_tokens:6} tokens, fact at the {name} (day {day}): {reply.text}")
