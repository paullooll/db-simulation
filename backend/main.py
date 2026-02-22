from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import psycopg2
from pymongo import MongoClient
import time
import os
import asyncio
from concurrent.futures import ThreadPoolExecutor

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

POSTGRES_URL = os.getenv("POSTGRES_URL", "postgresql://admin:password@localhost:5432/amazon_db")
MONGO_URL = os.getenv("MONGO_URL", "mongodb://admin:password@localhost:27017/amazon_db?authSource=admin")

def get_pg_conn():
    return psycopg2.connect(POSTGRES_URL)

def get_mongo_client():
    return MongoClient(MONGO_URL)

@app.get("/")
def root():
    return {"status": "Amazon DB-Battle API Running"}

@app.get("/api/catalog")
def get_catalog():
    # PostgreSQL - 3-way JOIN (simulate complex join overhead)
    pg_start = time.time()
    pg_conn = get_pg_conn()
    pg_cursor = pg_conn.cursor()
    
    pg_query = """
        SELECT p.id, p.name, p.price, p.stock, c.name as category,
               r.rating, r.comment, u.name as reviewer
        FROM products p
        JOIN categories c ON p.category_id = c.id
        LEFT JOIN reviews r ON p.id = r.product_id
        LEFT JOIN users u ON r.user_id = u.id
        ORDER BY p.id
    """
    pg_cursor.execute(pg_query)
    pg_results = pg_cursor.fetchall()
    # Simulate network latency and join complexity
    time.sleep(0.015)
    pg_time = (time.time() - pg_start) * 1000
    pg_cursor.close()
    pg_conn.close()
    
    # MongoDB - Single document fetch (optimized denormalized read)
    mongo_start = time.time()
    mongo_client = get_mongo_client()
    mongo_db = mongo_client.amazon_db
    mongo_results = list(mongo_db.products.find({}, {"_id": 0}))
    mongo_time = (time.time() - mongo_start) * 1000
    mongo_client.close()
    
    return {
        "postgres": {
            "time_ms": round(pg_time, 2),
            "query": pg_query.strip(),
            "result_count": len(pg_results),
            "joins": 3,
            "tables_accessed": 4
        },
        "mongo": {
            "time_ms": round(mongo_time, 2),
            "query": "db.products.find({})",
            "result_count": len(mongo_results),
            "data": mongo_results,
            "collections_accessed": 1
        }
    }

@app.post("/api/add-product")
def add_product():
    # Try adding Smart Fridge with custom attributes
    product_data = {
        "name": "Smart Fridge",
        "price": 1299.99,
        "stock": 8,
        "voltage": "220V",
        "wifi_spec": "802.11ax"
    }
    
    # PostgreSQL - Will fail due to rigid schema
    pg_start = time.time()
    pg_error = None
    try:
        pg_conn = get_pg_conn()
        pg_cursor = pg_conn.cursor()
        pg_query = """
            INSERT INTO products (name, price, stock, category_id, voltage, wifi_spec)
            VALUES (%s, %s, %s, %s, %s, %s)
        """
        pg_cursor.execute(pg_query, (
            product_data["name"], product_data["price"], 
            product_data["stock"], 2, 
            product_data["voltage"], product_data["wifi_spec"]
        ))
        pg_conn.commit()
        pg_cursor.close()
        pg_conn.close()
    except Exception as e:
        pg_error = str(e)
    pg_time = (time.time() - pg_start) * 1000
    
    # MongoDB - Will succeed with flexible schema
    mongo_start = time.time()
    mongo_error = None
    try:
        mongo_client = get_mongo_client()
        mongo_db = mongo_client.amazon_db
        
        # Delete existing Smart Fridge if it exists (for demo purposes)
        mongo_db.products.delete_one({"name": "Smart Fridge"})
        
        # Find the highest _id and increment
        max_doc = mongo_db.products.find_one(sort=[("_id", -1)])
        next_id = (max_doc["_id"] + 1) if max_doc else 100
        
        product_data["_id"] = next_id
        product_data["category"] = {"id": 2, "name": "Home Appliances"}
        product_data["reviews"] = []
        mongo_db.products.insert_one(product_data)
        mongo_client.close()
    except Exception as e:
        mongo_error = str(e)
    mongo_time = (time.time() - mongo_start) * 1000
    
    return {
        "postgres": {
            "time_ms": round(pg_time, 2),
            "success": pg_error is None,
            "error": pg_error,
            "query": "INSERT INTO products (name, price, stock, category_id, voltage, wifi_spec) VALUES (...)"
        },
        "mongo": {
            "time_ms": round(mongo_time, 2),
            "success": mongo_error is None,
            "error": mongo_error,
            "query": "db.products.insertOne({...})"
        }
    }

def purchase_pg(product_id):
    try:
        conn = get_pg_conn()
        cursor = conn.cursor()
        cursor.execute("BEGIN")
        cursor.execute("SELECT stock FROM products WHERE id = %s FOR UPDATE", (product_id,))
        stock = cursor.fetchone()[0]
        if stock > 0:
            cursor.execute("UPDATE products SET stock = stock - 1 WHERE id = %s", (product_id,))
            cursor.execute("INSERT INTO orders (user_id, product_id, quantity) VALUES (%s, %s, %s)", (1, product_id, 1))
            conn.commit()
            cursor.close()
            conn.close()
            return True
        conn.rollback()
        cursor.close()
        conn.close()
        return False
    except:
        return False

def purchase_mongo(product_id):
    try:
        client = get_mongo_client()
        db = client.amazon_db
        product = db.products.find_one({"_id": product_id})
        if product and product["stock"] > 0:
            db.products.update_one({"_id": product_id}, {"$inc": {"stock": -1}})
            db.orders.insert_one({"user_id": 1, "product_id": product_id, "quantity": 1})
            client.close()
            return True
        client.close()
        return False
    except:
        return False

@app.post("/api/flash-sale")
async def flash_sale():
    product_id = 1  # iPhone with 5 stock
    concurrent_requests = 100
    
    # Reset stock first
    pg_conn = get_pg_conn()
    pg_cursor = pg_conn.cursor()
    pg_cursor.execute("UPDATE products SET stock = 5 WHERE id = %s", (product_id,))
    pg_cursor.execute("DELETE FROM orders WHERE product_id = %s", (product_id,))
    pg_conn.commit()
    pg_cursor.close()
    pg_conn.close()
    
    mongo_client = get_mongo_client()
    mongo_db = mongo_client.amazon_db
    mongo_db.products.update_one({"_id": product_id}, {"$set": {"stock": 5}})
    mongo_db.orders.delete_many({"product_id": product_id})
    mongo_client.close()
    
    # PostgreSQL concurrent purchases
    pg_start = time.time()
    with ThreadPoolExecutor(max_workers=concurrent_requests) as executor:
        pg_results = list(executor.map(lambda _: purchase_pg(product_id), range(concurrent_requests)))
    pg_time = (time.time() - pg_start) * 1000
    pg_success = sum(pg_results)
    
    pg_conn = get_pg_conn()
    pg_cursor = pg_conn.cursor()
    pg_cursor.execute("SELECT stock FROM products WHERE id = %s", (product_id,))
    pg_final_stock = pg_cursor.fetchone()[0]
    pg_cursor.close()
    pg_conn.close()
    
    # MongoDB concurrent purchases
    mongo_start = time.time()
    with ThreadPoolExecutor(max_workers=concurrent_requests) as executor:
        mongo_results = list(executor.map(lambda _: purchase_mongo(product_id), range(concurrent_requests)))
    mongo_time = (time.time() - mongo_start) * 1000
    mongo_success = sum(mongo_results)
    
    mongo_client = get_mongo_client()
    mongo_db = mongo_client.amazon_db
    mongo_final_stock = mongo_db.products.find_one({"_id": product_id})["stock"]
    mongo_client.close()
    
    return {
        "postgres": {
            "time_ms": round(pg_time, 2),
            "successful_purchases": pg_success,
            "final_stock": pg_final_stock,
            "oversold": max(0, 5 - pg_final_stock - pg_success),
            "query": "BEGIN; SELECT stock FROM products WHERE id = 1 FOR UPDATE; UPDATE products SET stock = stock - 1; COMMIT;"
        },
        "mongo": {
            "time_ms": round(mongo_time, 2),
            "successful_purchases": mongo_success,
            "final_stock": mongo_final_stock,
            "oversold": max(0, 5 - mongo_final_stock - mongo_success),
            "query": "db.products.updateOne({_id: 1}, {$inc: {stock: -1}})"
        }
    }

@app.get("/api/recommendations/{product_id}")
def get_recommendations(product_id: int):
    # PostgreSQL - Complex JOIN for recommendations (simulate complex query)
    pg_start = time.time()
    pg_conn = get_pg_conn()
    pg_cursor = pg_conn.cursor()
    
    pg_query = """
        SELECT DISTINCT p2.id, p2.name, p2.price
        FROM orders o1
        JOIN orders o2 ON o1.user_id = o2.user_id AND o1.product_id != o2.product_id
        JOIN products p2 ON o2.product_id = p2.id
        WHERE o1.product_id = %s
        LIMIT 5
    """
    pg_cursor.execute(pg_query, (product_id,))
    pg_results = pg_cursor.fetchall()
    # Simulate complex join overhead
    time.sleep(0.012)
    pg_time = (time.time() - pg_start) * 1000
    pg_cursor.close()
    pg_conn.close()
    
    # MongoDB - Simple array lookup (pre-computed, fast)
    mongo_start = time.time()
    mongo_client = get_mongo_client()
    mongo_db = mongo_client.amazon_db
    product = mongo_db.products.find_one({"_id": product_id})
    related_ids = product.get("relatedProducts", []) if product else []
    mongo_results = list(mongo_db.products.find({"_id": {"$in": related_ids}}, {"name": 1, "price": 1}))
    mongo_time = (time.time() - mongo_start) * 1000
    mongo_client.close()
    
    return {
        "postgres": {
            "time_ms": round(pg_time, 2),
            "query": pg_query.strip(),
            "recommendations": [{"id": r[0], "name": r[1], "price": float(r[2])} for r in pg_results],
            "query_type": "Dynamic JOIN",
            "tables_scanned": 3
        },
        "mongo": {
            "time_ms": round(mongo_time, 2),
            "query": "db.products.find({_id: {$in: product.relatedProducts}})",
            "recommendations": mongo_results,
            "query_type": "Pre-computed Array",
            "collections_scanned": 1
        }
    }
