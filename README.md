# Shoplio — Full-Stack E-Commerce Application

A modern, full-featured e-commerce platform built with React, Node.js, Express, and MongoDB.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite, Tailwind CSS, Redux Toolkit, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Real-time | Socket.IO |

## Features

- JWT authentication with role-based access (Admin / User)
- Product catalog with search, filter, sort, pagination
- Shopping cart with quantity management
- Wishlist
- Multi-step checkout flow
- Order tracking with status timeline
- Product reviews & ratings
- Admin dashboard with analytics
- Real-time order updates via Socket.IO
- Responsive mobile-first UI

## Quick Start

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI
npm install
npm run seed      # Seed demo data
npm run dev       # Start on port 5000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev       # Start on port 5173
```

### 3. Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | admin123 |
| User | john@example.com | user123 |

## Project Structure

```
e-comm/
├── backend/
│   ├── config/         # DB connection
│   ├── controllers/    # Route handlers
│   ├── middleware/     # Auth, error, upload
│   ├── models/         # Mongoose schemas
│   ├── routes/         # Express routers
│   ├── utils/          # Seeder
│   └── server.js
└── frontend/
    └── src/
        ├── components/ # Reusable UI
        ├── pages/      # Route pages
        │   └── admin/  # Admin panel
        ├── redux/      # Store + slices
        └── services/   # Axios instance
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/products | List products |
| GET | /api/products/:id | Product detail |
| POST | /api/products | Create (admin) |
| PUT | /api/products/:id | Update (admin) |
| DELETE | /api/products/:id | Delete (admin) |
| GET | /api/cart | Get cart |
| POST | /api/cart | Add to cart |
| POST | /api/orders | Place order |
| GET | /api/orders/my | My orders |
| GET | /api/orders | All orders (admin) |
| PUT | /api/orders/:id | Update status (admin) |

## Deployment

- **Frontend** → Vercel / Netlify (set `VITE_API_URL` env var)
- **Backend** → Render / Railway (set all `.env` vars)
- **Database** → MongoDB Atlas (free tier)
