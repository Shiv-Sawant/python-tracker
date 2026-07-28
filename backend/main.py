from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from models import Product
from database import session, engine
import database_models
from sqlalchemy.orm import Session

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

database_models.Base.metadata.create_all(bind=engine)

products = [
    Product(id=1, name="Apple iPhone 16", category="Mobile", price=79999, stock=25),
    Product(id=2, name="Samsung Galaxy S25", category="Mobile", price=74999, stock=18),
    Product(id=3, name="Dell Inspiron 15", category="Laptop", price=62999, stock=16),
    Product(id=4, name="HP Pavilion 14", category="Laptop", price=48999, stock=15),
    Product(id=5, name="Sony WH-1000XM6", category="Headphones", price=29999, stock=30),
]


def get_db():
    db = session()
    try:
        yield db
    finally:
        db.close()


def init_db():
    db = session()

    count = db.query(database_models.Product).count

    if count == 0:
        for product in products:
            db.add(database_models.Product(**product.model_dump()))
        db.commit()


init_db()


@app.get("/products")
def get_products(db: Session = Depends(get_db)):
    db_products = db.query(database_models.Product).all()
    return db_products


# get all products
@app.get("/products/{id}")
def get_product_by_id(id: int, db: Session = Depends(get_db)):
    db_product = (
        db.query(database_models.Product)
        .filter(database_models.Product.id == id)
        .first()
    )
    if db_product:
        return db_product
    return "Product Not Found"


# add product
@app.post("/products")
def add_product(product: Product, db: Session = Depends(get_db)):
    if not product:
        return "Please Provide Product"
    else:
        db.add(database_models.Product(**product.model_dump()))
        db.commit()
        return "product added successfully"


# update product
@app.put("/products/{id}")
def update_product(id: int, product: Product, db: Session = Depends(get_db)):
    db_product = (
        db.query(database_models.Product)
        .filter(database_models.Product.id == id)
        .first()
    )

    if db_product:
        db_product.category = product.category
        db_product.stock = product.stock
        db_product.price = product.price
        db_product.name = product.name
        db.commit()
        return "Product Updated Successfully"
    else:
        return "Product Not Found"


# delete product
@app.delete("/products/{id}")
def delete_product(id: int, db: Session = Depends(get_db)):
    db_product = (
        db.query(database_models.Product)
        .filter(database_models.Product.id == id)
        .first()
    )
    if db_product:
        db.delete(db_product)
        db.commit()
        return "Product Deleted Successfully"
    else:
        return "Product Not Found"
