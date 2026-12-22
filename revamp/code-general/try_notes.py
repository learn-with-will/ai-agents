# try_notes.py
from cafe.limits import Limits
from cafe.notes import NOTE_TOOLS, run_note_tool
from cafe.tool_loop import run_loop

SYSTEM = ("You help Corner Café's staff. You keep notes in files, because you remember nothing "
          "between conversations. Look in your notes before you answer, and save new facts. "
          "Today is 22 December 2026.")
for message in ["From now on, oat milk arrives on Tuesdays instead of Mondays.",
                "Which day does the oat milk come?"]:
    print("Staff:", message)  # each message starts a new conversation
    print("Assistant:", run_loop(SYSTEM, NOTE_TOOLS, run_note_tool, [message],
                                 Limits(max_seconds=120)))
