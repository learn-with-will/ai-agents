# cafe/notes.py
from pathlib import Path
from typing import Any
from cafe.tools import tool

FOLDER = Path("cafe_notes")
FILE = {"type": "string", "description": "A file name such as 'suppliers.md'."}
NOTE_TOOLS = [
    tool("list_notes", "List the files in your notes. Look here before you answer."),
    tool("read_note", "Read one of your note files.", file=FILE),
    tool("write_note", "Create or replace a note file. Write facts about suppliers and café "
         "routines only, with today's date. Never write personal details about customers.",
         file=FILE, text={"type": "string", "description": "The full new content."}),
]


def path_for(file: str) -> Path:
    path = (FOLDER / file).resolve()
    if path.parent != FOLDER.resolve() or path.suffix != ".md":
        raise ValueError(f"'{file}' is not allowed. Use a plain name that ends in .md.")
    return path


def run_note_tool(name: str, args: dict[str, Any]) -> str:
    FOLDER.mkdir(exist_ok=True)
    if name == "list_notes":
        return "\n".join(p.name for p in sorted(FOLDER.glob("*.md"))) or "No notes yet."
    path = path_for(args["file"])
    if name == "read_note":
        return path.read_text(encoding="utf-8") if path.exists() else "No such note."
    path.write_text(args["text"][:4000], encoding="utf-8")  # a cap, so notes stay short
    return f"Saved {path.name}."
