# cafe/sales_tools.py
from pathlib import Path

SALES = Path(__file__).parent.parent / "sales"  # one CSV file of orders per day


def list_days() -> str:
    """List the days for which there is a sales file."""
    return "\n".join(p.stem for p in sorted(SALES.glob("*.csv")))


def portions_sold(day: str, item: str) -> str:
    """How many portions of one item were sold on one day.

    Args:
        day: The day as YYYY-MM-DD, from list_days.
        item: A menu item, for example "latte".
    """
    path = SALES / f"{day}.csv"
    if path.parent != SALES or not path.exists():
        return f"There is no sales file for {day}."
    rows = [line.split(",") for line in path.read_text(encoding="utf-8").splitlines()[1:]]
    return str(sum(int(quantity) for _, name, quantity, _ in rows if name == item))
