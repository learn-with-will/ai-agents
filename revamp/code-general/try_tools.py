# try_tools.py
from cafe.tools import run_tool

print(run_tool("check_stock", {"item": "Croissant"}))
print(run_tool("check_stock", {"item": "mocha"}))
print(run_tool("place_order", {"item": "croissant", "quantity": 20}))
print(run_tool("place_order", {"item": "croissant", "quantity": 2}))
