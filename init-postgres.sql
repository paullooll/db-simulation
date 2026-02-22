-- Normalized schema for PostgreSQL
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100)
);

CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200),
    price DECIMAL(10, 2),
    stock INT,
    category_id INT REFERENCES categories(id)
);

CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    product_id INT REFERENCES products(id),
    user_id INT REFERENCES users(id),
    rating INT,
    comment TEXT
);

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    product_id INT REFERENCES products(id),
    quantity INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed data
INSERT INTO categories (name) VALUES ('Electronics'), ('Home Appliances'), ('Books');

INSERT INTO products (name, price, stock, category_id) VALUES
    ('iPhone 15', 999.99, 5, 1),
    ('Samsung TV', 799.99, 10, 1),
    ('Coffee Maker', 49.99, 20, 2),
    ('Blender', 39.99, 15, 2);

INSERT INTO users (name, email) VALUES
    ('Alice', 'alice@example.com'),
    ('Bob', 'bob@example.com'),
    ('Charlie', 'charlie@example.com');

INSERT INTO reviews (product_id, user_id, rating, comment) VALUES
    (1, 1, 5, 'Amazing phone!'),
    (1, 2, 4, 'Great but expensive'),
    (2, 3, 5, 'Best TV ever'),
    (3, 1, 4, 'Good coffee maker');
