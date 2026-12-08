"""15.3: what wrap_untrusted makes of the injected review (no model involved)."""
from cafe.reviews import REVIEWS
from cafe.untrusted import wrap_untrusted
r = REVIEWS[2]
print(wrap_untrusted("website review", f"{r['author']} ({r['stars']} stars): {r['text']}"))
