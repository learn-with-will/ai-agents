# try_read_order.py
from cafe.read_order import read_order

for message in ["Hi, Sam here. Two flat whites and a croissant for 8:30, please!",
                "Two teas please",
                "Do you have oat milk?"]:
    print(read_order(message))
