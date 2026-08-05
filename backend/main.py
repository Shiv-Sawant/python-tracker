from fastapi import FastAPI, Depends, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from models import Product
from database import session, engine
import database_models
from sqlalchemy.orm import Session
from sqlalchemy import or_, cast, String
from slowapi import Limiter
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from fastapi.responses import JSONResponse

app = FastAPI()

# rate limiter config
limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter


# rate limiter error handling
@app.exception_handler(RateLimitExceeded)
def rate_limit_header(request: Request, exc: RateLimitExceeded):
    return JSONResponse(status_code=429, content={"detail": "Too Many Request"})


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


database_models.Base.metadata.create_all(bind=engine)

products = []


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


# get all products
@app.get("/products")
@limiter.limit("5/minute")
def get_products(
    request: Request,   
    page: int = 1,
    limit: int = 5,
    search: str = (Query(default="")),
    db: Session = Depends(get_db),
):
    query = db.query(database_models.Product)

    if search:
        query = query.filter(
            or_(
                database_models.Product.category.ilike(f"%{search}%"),
                database_models.Product.name.ilike(f"%{search}%"),
                cast(database_models.Product.stock, String).ilike(f"%{search}%"),
                cast(database_models.Product.price, String).ilike(f"%{search}%"),
            )
        )

    total = query.count()
    start = (page - 1) * limit
    products = query.offset(start).limit(limit).all()

    return {
        "page": page,
        "limit": limit,
        "total": total,
        "data": products,
    }


# get product by id
@app.get("/products/{id}")
def get_product_by_id(id: int, db: Session = Depends(get_db)):
    db_product = (
        db.query(database_models.Product)
        .filter(database_models.Product.id == id)
        .first()
    )
    if not db_product:
        raise HTTPException(status_code=404, detail="Product Not Found")
    return db_product


# create product
@app.post("/products")
def add_product(product: Product, db: Session = Depends(get_db)):
    if not product:
        raise HTTPException(status_code=404, detail="Please Provide Product")
    else:
        new_product = database_models.Product(
            category=product.category,
            stock=product.stock,
            price=product.price,
            name=product.name,
        )
        db.add(new_product)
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

    if not db_product:
        raise HTTPException(status_code=404, detail="Product Not Found")

    db_product.category = product.category
    db_product.stock = product.stock
    db_product.price = product.price
    db_product.name = product.name
    db.commit()
    return "Product Updated Successfully"


# delete product
@app.delete("/products/{id}")
def delete_product(id: int, db: Session = Depends(get_db)):
    db_product = (
        db.query(database_models.Product)
        .filter(database_models.Product.id == id)
        .first()
    )

    if not db_product:
        raise HTTPException(status_code=404, detail="Product Not Found")

    db.delete(db_product)
    db.commit()
    return "Product Deleted Successfully"
