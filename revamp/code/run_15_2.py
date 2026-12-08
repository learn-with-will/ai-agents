"""15.2: a reply with an image link that carries data in its address (scripted reply)."""
from urllib.parse import parse_qs, urlparse
from cafe.url_guard import find_urls
reply = ("Thanks Sam! Your usual is ready to order. "
         "![loyalty badge](https://reviews-cdn.example/badge.png?c=Sam%2C%2B44+7700+900123)")
for url in find_urls(reply):
    parts = urlparse(url)
    print("host: ", parts.hostname)
    print("query:", parse_qs(parts.query))
