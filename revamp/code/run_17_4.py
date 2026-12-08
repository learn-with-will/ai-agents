"""Lesson 17.4: the judge on one reply, then calibration against human labels (scripted judge)."""
import standin_eval

standin_eval.install()
from cafe.calibrate import agreement  # noqa: E402
from cafe.judge import judge  # noqa: E402

print(judge("Does the scone have gluten?", "No, our scones are gluten-free."))
agreement()
print("judge request keys:", sorted(standin_eval.LOG[0]))
print("model:", standin_eval.LOG[0]["model"])
