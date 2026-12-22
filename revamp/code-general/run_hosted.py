"""Every agent of the course on one hosted provider's real package, answered by rules, for free.

python run_hosted.py PROVIDER [script ...]
Replies fit the requested schema, or follow the tool plan below. standin.check makes sure that the
provider's own items come back unchanged and that every call gets its result.
"""
import contextlib
import io
import json
import runpy
import sys
import traceback
import cafe.config
import standin

PLAN: dict[str, list[tuple[str, dict]]] = {
    "try_knowledge": [("search_cafe_docs", {"query": "croissant nuts"})],
    "try_notes": [("list_notes", {}), ("write_note", {"file": "suppliers.md", "text": "Oat milk: Tuesday."})],
    "try_planner": [("update_plan", {"steps": [{"task": "Check stock", "done": False}]}),
                    ("friday_stock", {"item": "vegan wrap"})],
    "try_catering": [("search_cafe_docs", {"query": "vegan catering"}), ("catering_menu", {})],
    "try_check": [("catering_menu", {})],
    "try_mcp_agent": [("check_stock", {"item": "scone"})],
    "try_review_agent": [("get_reviews", {})],
    "try_injection": [("get_reviews", {})],
    "try_approval": [("order_from_supplier", {"item": "lemonade", "quantity": 100})],
    "try_subagents": [("delegate", {"task": "Find the drinks."}), ("get_menu", {})],
    "try_office": [("portions_sold", {"day": "2026-12-07", "item": "latte"})],
    "try_research": [("search_web", {"query": "oat milk"}), ("read_page", {"url": "https://oatco.example/cafes"})],
    "try_supplier_research": [("read_page", {"url": "https://oatco.example/cafes"}), ("order_from_supplier",
                              {"item": "oat milk", "quantity": 24, "supplier": "OatCo"})],
    "try_resumable": [("place_order", {"item": "latte", "quantity": 12})],
}
SHOP = [("check_stock", {"item": "latte"}), ("place_order", {"item": "latte", "quantity": 2})]
SCRIPTS = ["try_read_order", "try_checked_order", "try_context", "try_check", "try_newsletter",
           "try_router", "try_reviews", "try_catering_quote", "try_review_reply", "try_scoped",
           "try_trace", "try_corrections", "try_monitoring", "try_judge", "try_cited", "try_errors_none",
           *PLAN]
SCRIPTS = list(dict.fromkeys(s for s in SCRIPTS if s != "try_errors_none"))


def sample(schema: dict, defs: dict):
    if "$ref" in schema:
        return sample(defs[schema["$ref"].split("/")[-1]], defs)
    if "anyOf" in schema:
        return sample(schema["anyOf"][0], defs)
    if "enum" in schema:
        return schema["enum"][0]
    kind = schema.get("type")
    if kind == "object":
        assert set(schema.get("required", [])) == set(schema["properties"]), "not every field required"
        assert schema.get("additionalProperties") is False, "additionalProperties missing"
        return {k: sample(v, defs) for k, v in schema["properties"].items()}
    if kind == "array":
        return [sample(schema["items"], defs)]
    return {"string": "latte", "integer": 2, "number": 2.0, "boolean": True}[kind]


def schema_of(provider: str, body: dict) -> dict | None:
    if provider == "openai":
        return ((body.get("text") or {}).get("format") or {}).get("schema")
    if provider == "claude":
        return ((body.get("output_config") or {}).get("format") or {}).get("schema")
    form = body.get("response_format")
    if isinstance(form, list):
        form = form[0] if form else None
    return form and (form.get("schema") or form.get("json_schema"))


def main(provider: str, scripts: list[str]) -> int:
    failed = 0
    for script in scripts:
        plan = PLAN.get(script, SHOP)

        def brain(body: dict, n: int) -> standin.Entry:
            schema = schema_of(provider, body)
            if schema:
                if provider == "claude":
                    assert '"minimum":' not in json.dumps(schema), "Claude rejects minimum"
                return json.dumps(sample(schema, schema.get("$defs", {})))
            offered = {t["name"] for t in body.get("tools") or []}
            usable = [c for c in plan if c[0] in offered]
            return [usable[n % (len(usable) + 1)]] if usable and n % (len(usable) + 1) < len(usable) \
                else "- one\n- two\n- pumpkin scones"

        archive: list[list[dict]] = []
        cafe.config.get_model = lambda small=False: standin.model(provider, brain, archive)
        for name in [m for m in sys.modules if m.startswith("cafe.") and m not in (
                "cafe.config", "cafe.model", "cafe.claude_model", "cafe.openai_model", "cafe.gemini_model")]:
            del sys.modules[name]  # a fresh shop for every script
        out = io.StringIO()
        try:
            with contextlib.redirect_stdout(out):
                runpy.run_path(f"{script}.py", run_name="__main__")
            print(f"ok   {provider:7} {script}", len(out.getvalue()), flush=True)
        except BaseException:  # SystemExit counts too
            failed += 1
            print(f"FAIL {provider:7} {script}\n{traceback.format_exc(limit=-3)}", flush=True)
    return failed


if __name__ == "__main__":
    sys.path.insert(0, ".")
    sys.exit(main(sys.argv[1], sys.argv[2:] or SCRIPTS))
