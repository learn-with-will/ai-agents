# cafe/research.py
from typing import Any
from cafe.practice_web import read_page, search_web
from cafe.tools import tool
from cafe.untrusted import POLICY, wrap_untrusted

RESEARCH_TOOLS = [
    tool("search_web", "Search the web. Returns up to 3 addresses with the first words of each page.",
         query={"type": "string", "description": "A few words."}),
    tool("read_page", "Read one page in full. Do this before you state a fact from it.",
         url={"type": "string", "description": "An address from search_web."}),
]
RESEARCH_SYSTEM = (
    "You research suppliers for Corner Café. Search with a few words, read the useful pages, then "
    "check which facts are still missing and search again. Search at most 5 times. Name the page "
    "address for every fact. Say plainly what you could not find." + POLICY)


def run_research_tool(name: str, args: dict[str, Any]) -> str:
    if name == "search_web":
        return wrap_untrusted("web search", search_web(args["query"]))
    return wrap_untrusted(args["url"], read_page(args["url"]))
