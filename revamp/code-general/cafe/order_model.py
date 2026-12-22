# cafe/order_model.py
from pydantic import BaseModel, ConfigDict, Field


class OrderLine(BaseModel):
    model_config = ConfigDict(extra="forbid")
    item: str = Field(description="A menu item name, such as 'flat white'.")
    quantity: int = Field(ge=1, description="How many of this item.")


class Order(BaseModel):
    model_config = ConfigDict(extra="forbid")
    customer_name: str | None = Field(description="The name for the order, if given.")
    lines: list[OrderLine]
    pickup_time: str | None = Field(description="Pickup time as HH:MM, if given.")
