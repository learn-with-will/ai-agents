# cafe/versions.py
import hashlib

VERSIONS = {
    "v7": {"model": "gpt-6.2-sol", "prompt": "prompts/order-assistant-v7.md"},
    "v8": {"model": "gpt-6.2-sol", "prompt": "prompts/order-assistant-v8.md"},
}
STABLE, CANARY = "v7", "v8"
CANARY_SHARE = 0.10  # one customer in ten gets the new version


def version_for(customer_id: str) -> str:
    digest = hashlib.sha256(customer_id.encode()).digest()
    slot = int.from_bytes(digest[:4], "big") / 2**32  # from 0 to 1, fixed for each customer
    return CANARY if slot < CANARY_SHARE else STABLE
