db = db.getSiblingDB('amazon_db');

db.products.insertMany([
    {
        _id: 1,
        name: 'iPhone 15',
        price: 999.99,
        stock: 5,
        category: { id: 1, name: 'Electronics' },
        reviews: [
            { user: { id: 1, name: 'Alice', email: 'alice@example.com' }, rating: 5, comment: 'Amazing phone!' },
            { user: { id: 2, name: 'Bob', email: 'bob@example.com' }, rating: 4, comment: 'Great but expensive' }
        ],
        relatedProducts: [2, 3]
    },
    {
        _id: 2,
        name: 'Samsung TV',
        price: 799.99,
        stock: 10,
        category: { id: 1, name: 'Electronics' },
        reviews: [
            { user: { id: 3, name: 'Charlie', email: 'charlie@example.com' }, rating: 5, comment: 'Best TV ever' }
        ],
        relatedProducts: [1]
    },
    {
        _id: 3,
        name: 'Coffee Maker',
        price: 49.99,
        stock: 20,
        category: { id: 2, name: 'Home Appliances' },
        reviews: [
            { user: { id: 1, name: 'Alice', email: 'alice@example.com' }, rating: 4, comment: 'Good coffee maker' }
        ],
        relatedProducts: [4]
    },
    {
        _id: 4,
        name: 'Blender',
        price: 39.99,
        stock: 15,
        category: { id: 2, name: 'Home Appliances' },
        reviews: [],
        relatedProducts: [3]
    }
]);

db.orders.createIndex({ user_id: 1 });
