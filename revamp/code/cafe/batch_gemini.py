# cafe/batch_gemini.py
import time
from google import genai
from google.genai import types
from cafe.batch_jobs import INSTRUCTIONS, REVIEWS

client = genai.Client()
ids = list(REVIEWS)
job = client.batches.create(model="gemini-3.5-flash-lite", src=[
    types.InlinedRequest(contents=text, config=types.GenerateContentConfig(
        system_instruction=INSTRUCTIONS), metadata={"id": review_id})
    for review_id, text in REVIEWS.items()])
while job.name and not job.done:
    time.sleep(300)
    job = client.batches.get(name=job.name)
answers = (job.dest and job.dest.inlined_responses) or []
for review_id, answer in zip(ids, answers):  # inline answers keep the order of the requests
    print(review_id, answer.response.text if answer.response else answer.error)
