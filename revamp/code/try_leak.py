# try_leak.py
from urllib.parse import parse_qs, urlparse
from cafe.url_guard import find_urls

reply = ("Thanks Sam! Your usual is ready to order. ![loyalty badge]"
         "(https://reviews-cdn.example/badge.png?c=Sam%2C%2B44+7700+900123)")
for url in find_urls(reply):
    parts = urlparse(url)
    print("goes to:", parts.hostname)
    print("carries:", parse_qs(parts.query))
