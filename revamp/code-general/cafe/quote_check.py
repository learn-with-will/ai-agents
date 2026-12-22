# cafe/quote_check.py
from cafe.catering import CATERING, FRIDAY_STOCK, MAINS


def check_quote(lines: list[dict], guests: int, vegan_guests: int, total: float) -> str:
    problems = []
    for line in lines:
        if line["item"] not in CATERING:
            problems.append(f"'{line['item']}' is not on the catering menu.")
        elif line["quantity"] > FRIDAY_STOCK[line["item"]]:
            problems.append(f"Only {FRIDAY_STOCK[line['item']]} {line['item']} on Friday.")
    known = [l for l in lines if l["item"] in CATERING]
    mains = sum(l["quantity"] for l in known if l["item"] in MAINS)
    vegan = sum(l["quantity"] for l in known if l["item"] in MAINS and CATERING[l["item"]]["vegan"])
    real_total = round(sum(CATERING[l["item"]]["price"] * l["quantity"] for l in known), 2)
    if mains < guests:
        problems.append(f"{mains} mains for {guests} guests.")
    if vegan < vegan_guests:
        problems.append(f"{vegan} vegan mains for {vegan_guests} vegan guests.")
    if abs(real_total - total) > 0.005:
        problems.append(f"The total is {real_total:.2f}, not {total:.2f}.")
    return "Problems:\n- " + "\n- ".join(problems) if problems else "OK: the quote checks out."
