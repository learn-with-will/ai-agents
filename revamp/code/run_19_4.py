"""Lesson 19.4. The batch flow is real SDK code; the stand-in plays the batch API and
returns the results in reverse order on purpose; the summaries are SCRIPTED."""
import standin_extra
from standin import text
REVIEWS = {
    "review-2026-12-07-01": "Best flat white in town, and the staff remembered my name.",
    "review-2026-12-07-02": "Lovely scones but we waited 20 minutes at lunchtime.",
    "review-2026-12-07-03": "Cold latte, and nobody said sorry.",
}
standin_extra.install(batch_replies={
    "review-2026-12-07-01": {"content": [text("A regular praises the flat white and friendly staff. positive")]},
    "review-2026-12-07-02": {"content": [text("Good scones, but a 20-minute wait at lunch. mixed")]},
    "review-2026-12-07-03": {"content": [text("A cold latte and no apology. negative")]},
})
from cafe.review_batch import collect, submit

batch_id = submit(REVIEWS)
print("submitted", batch_id)
summaries = collect(batch_id, wait_seconds=0)
for review_id in REVIEWS:  # match by custom_id, never by position
    print(f"{review_id}: {summaries[review_id]}")
print("results arrived in this order:",
      [k for k in summaries])
print("requests the SDK sent:", [list(e)[0] for e in standin_extra.LOG])
