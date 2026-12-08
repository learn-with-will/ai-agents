# cafe/review_batch.py
import time
from anthropic.types.message_create_params import MessageCreateParamsNonStreaming
from anthropic.types.messages.batch_create_params import Request
from cafe.order_assistant import client

INSTRUCTIONS = ("Summarize this Corner Café review in one sentence, then add one label: "
                "positive, mixed or negative.")


def submit(reviews: dict[str, str]) -> str:
    batch = client.messages.batches.create(requests=[
        Request(custom_id=review_id, params=MessageCreateParamsNonStreaming(
            model="claude-haiku-5-5", max_tokens=4000, system=INSTRUCTIONS,
            messages=[{"role": "user", "content": text}]))
        for review_id, text in reviews.items()])
    return batch.id


def collect(batch_id: str, wait_seconds: float = 300) -> dict[str, str]:
    while client.messages.batches.retrieve(batch_id).processing_status != "ended":
        time.sleep(wait_seconds)
    summaries: dict[str, str] = {}
    for item in client.messages.batches.results(batch_id):
        if item.result.type == "succeeded":
            blocks = item.result.message.content
            summaries[item.custom_id] = "".join(b.text for b in blocks if b.type == "text")
        else:  # errored, canceled or expired: not billed, try again tomorrow
            summaries[item.custom_id] = f"[{item.result.type}]"
    return summaries
