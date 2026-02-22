# Amazon DB-Battle Simulation

A Dockerized full-stack simulation comparing PostgreSQL (RDBMS) and MongoDB (NoSQL) trade-offs using an Amazon-style mobile interface.

## Architecture

- **postgres-db**: PostgreSQL with normalized schema (512MB RAM, 0.5 CPU)
- **mongo-db**: MongoDB with denormalized documents (512MB RAM, 0.5 CPU)
- **backend-api**: FastAPI (Python) handling database operations
- **frontend-ui**: React mobile interface (375px width)

## Features

### 📱 Mobile Interface with 4 Tabs:

1. **HOME (Catalog Feed)**: Compare 3-way JOIN vs single document fetch
2. **PRODUCT (Flexible Schema)**: Test schema rigidity with custom attributes
3. **CART (Flash Sale)**: ACID vs BASE consistency with concurrent purchases
4. **ACTIVITY (Recommendations)**: Relational queries vs pre-computed data

### 🔧 Admin Overlay

Each tab includes an admin overlay showing:
- Execution time (ms)
- Raw queries
- Resource usage

## Quick Start

### Prerequisites

- Docker & Docker Compose
- Ports 3000, 8000, 5432, 27017 available

### Commands

```bash
# Start all services
docker-compose up --build

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000

# Stop services
docker-compose down

# Clean up (remove volumes)
docker-compose down -v
```

## Database Initialization

Both databases are automatically seeded with sample data:

**PostgreSQL** (Normalized):
- Users, Categories, Products, Reviews, Orders tables
- Foreign key relationships

**MongoDB** (Denormalized):
- Products collection with embedded reviews and category data
- Pre-computed relationships

## Testing Scenarios

### 1. Catalog Feed (HOME)
- Click "Load Product Feed"
- Observe latency difference between JOIN and document fetch

### 2. Schema Flexibility (PRODUCT)
- Click "Add Smart Fridge"
- See PostgreSQL fail on unknown columns
- See MongoDB succeed with flexible schema

### 3. Flash Sale (CART)
- Click "Start Flash Sale"
- 100 concurrent buyers, 5 items in stock
- PostgreSQL maintains ACID (no overselling)
- MongoDB may oversell due to eventual consistency

### 4. Recommendations (ACTIVITY)
- Select a product
- Click "Get Recommendations"
- Compare complex JOIN vs array lookup performance

## API Endpoints

- `GET /api/catalog` - Load product catalog
- `POST /api/add-product` - Add product with custom attributes
- `POST /api/flash-sale` - Simulate concurrent purchases
- `GET /api/recommendations/{product_id}` - Get product recommendations

## Trade-offs Demonstrated

| Feature | PostgreSQL (ACID) | MongoDB (BASE) |
|---------|------------------|----------------|
| **Joins** | Complex, slower | Embedded, faster |
| **Schema** | Rigid, requires migrations | Flexible, dynamic |
| **Consistency** | Strong (ACID) | Eventual (BASE) |
| **Relationships** | Native support | Manual/denormalized |

## Development

### Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend (React)
```bash
cd frontend
npm install
npm start
```

## Notes

- The mobile UI is optimized for 375px width (iPhone size)
- Resource limits are enforced via Docker Compose
- Initial data seeding happens automatically on first run
- Admin overlay provides real-time query inspection

## License

MIT
