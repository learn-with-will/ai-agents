# cafe/batch_claude.py
import time
import anthropic
from anthropic.types.message_create_params import MessageCreateParamsNonStreaming
from anthropic.types.messages.batch_create_params import Request
from cafe.batch_jobs import INSTRUCTIONS, REVIEWS

client = anthropic.Anthropic()
batch = client.messages.batches.create(requests=[
    Request(custom_id=review_id, params=MessageCreateParamsNonStreaming(
        model="claude-haiku-5-5", max_tokens=4000, system=INSTRUCTIONS,
        messages=[{"role": "user", "content": text}]))
    for review_id, text in REVIEWS.items()])
while batch.processing_status != "ended":
    time.sleep(300)
    batch = client.messages.batches.retrieve(batch.id)
for item in client.messages.batches.results(batch.id):  # results can arrive in any order
    if item.result.type == "succeeded":
        blocks = item.result.message.content
        print(item.custom_id, "".join(b.text for b in blocks if b.type == "text"))
    else:
        print(item.custom_id, "not done:", item.result.type)
