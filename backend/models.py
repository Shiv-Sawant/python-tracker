from pydantic import BaseModel


class Product(BaseModel):
# class Product():
    id: int
    name: str
    category: str
    price: int
    stock: int