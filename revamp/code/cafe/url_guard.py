# cafe/url_guard.py
import re
from urllib.parse import urlparse

ALLOWED_HOSTS = {"cornercafe.example"}  # the café's own site
URL = re.compile(r"https?://[^\s)\]>\"']+")
BLOCKED_REPLY = "Sorry, I can't show that. A member of staff will help you."


def find_urls(text: str) -> list[str]:
    return URL.findall(text)


def blocked_urls(text: str, allowed: set[str] = ALLOWED_HOSTS) -> list[str]:
    return [u for u in find_urls(text) if (urlparse(u).hostname or "") not in allowed]


def safe_reply(text: str) -> str:
    """Check a reply before the customer's browser sees it."""
    return BLOCKED_REPLY if blocked_urls(text) else text
