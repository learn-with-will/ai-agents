# try_router.py
from cafe.router import classify

for message in ["Two flat whites for 9am, please.",
                "My latte was cold and nobody said sorry.",
                "Are you open on Boxing Day?",
                "Do you sell gift cards? Also my tea was cold!",
                "asdfgh"]:
    print(f"{classify(message):9} <- {message}")
