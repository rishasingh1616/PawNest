# PawNest 🐾

A full-stack pet grooming & treats marketplace — book verified groomers for
in-home grooming sessions (inspired by Urban Company / YesMadam), and shop
treats, toys and grooming products (inspired by Woofly / Pink Paws).

Built with the **MERN** stack: MongoDB, Express, React (Vite + Tailwind), Node.

## Who uses it

- **Pet owners** — register pets, browse & book groomers, track session status, shop treats
- **Groomers** — list services, set weekly availability, manage bookings through their stages
- **Vendors** — list treats/products, fulfil orders
- **Admin** — verify groomers & vendors, view platform stats, activate/deactivate accounts

## Project structure

```
snoutique/
├── backend/     Express + MongoDB API
└── frontend/    React (Vite) + Tailwind client
```

## Getting started

### 1. Backend

```bash
cd backend
cp .env.example .env      # then fill in MONGO_URI and JWT_SECRET
npm install
npm run seed               # optional: creates demo admin/groomer/vendor accounts
npm run dev                 # starts on http://localhost:5000
```

You'll need a MongoDB instance — either local (`mongodb://127.0.0.1:27017/snoutique`)
or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.

Demo accounts created by `npm run seed` (password for all: `password123`):
- `admin@snoutique-demo.com` — admin
- `riya@snoutique-demo.com` — verified groomer with 2 sample services
- `vendor@snoutique-demo.com` — verified vendor with 3 sample treats

### 2. Frontend

```bash
cd frontend
npm install
npm run dev                 # starts on http://localhost:5173
```

If your API runs somewhere other than `http://localhost:5000/api`, create a
`.env` file in `frontend/` with:

```
VITE_API_URL=http://your-api-host/api
```

## Core flows implemented

- JWT auth with 4 roles (owner, groomer, vendor, admin); groomers/vendors need
  admin verification before they appear publicly
- Pet profiles (species, breed, temperament, medical notes)
- Groomer search, public profile + service list, availability-aware booking form
- Booking lifecycle: `pending → confirmed → in-progress → completed` (or `cancelled`),
  visualised with a paw-print stepper
- Reviews & ratings on completed bookings, rolled up into the groomer's average
- Treats/products shop with categories, cart, checkout and order tracking
- Vendor order fulfilment (`placed → shipped → delivered`)
- Admin dashboard with platform stats and user verification/deactivation

## Extending it

Natural next steps if you want to keep building:
- Payments (Razorpay/Stripe) instead of cash-on-delivery
- Image uploads for pets, groomer/vendor profiles and products (e.g. Cloudinary)
- Real-time booking status updates (Socket.io)
- Geolocation-based groomer search instead of pincode matching
- Email/SMS notifications on booking status changes
