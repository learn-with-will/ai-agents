# cafe/batch_openai.py
import json
import time
from openai import OpenAI
from cafe.batch_jobs import INSTRUCTIONS, REVIEWS

client = OpenAI()
lines = [json.dumps({"custom_id": review_id, "method": "POST", "url": "/v1/responses", "body": {
    "model": "gpt-6-luna", "instructions": INSTRUCTIONS, "input": text}})
    for review_id, text in REVIEWS.items()]
upload = client.files.create(file=("reviews.jsonl", "\n".join(lines).encode()), purpose="batch")
batch = client.batches.create(input_file_id=upload.id, endpoint="/v1/responses",
                              completion_window="24h")
while batch.status not in ("completed", "failed", "expired", "cancelled"):
    time.sleep(300)
    batch = client.batches.retrieve(batch.id)
if batch.output_file_id:
    for line in client.files.content(batch.output_file_id).text.splitlines():
        result = json.loads(line)  # results can arrive in any order
        items = result["response"]["body"]["output"]
        text = [p["text"] for i in items if i["type"] == "message" for p in i["content"]]
        print(result["custom_id"], *text)
