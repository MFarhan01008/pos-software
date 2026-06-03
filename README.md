# Pak POS — Point of Sale for Pakistan

A modern POS system for local retail shops and cafes. Built with Next.js, Tailwind CSS, Shadcn-style UI, and Zustand.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Features

| Module | Status |
|--------|--------|
| Billing / Register | ✅ Product grid, cart, tax, checkout, receipt print |
| Inventory | ✅ Add, edit, delete products with search |
| Dashboard | ✅ Live today's sales, orders, weekly chart |
| Auth (Login UI) | ✅ Demo login (Supabase pending) |
| Supabase | 📋 See `SUPABASE_SETUP.md` |

## How It Works

- **Products & orders** persist in browser `localStorage` via Zustand (works offline for demos)
- **Checkout** saves the order, decrements stock, and opens a printable receipt
- **Inventory changes** sync instantly to the Register screen
- **Dashboard** updates automatically after each sale

## Project Structure

```
src/
├── app/(dashboard)/
│   ├── register/         # Billing screen
│   ├── dashboard/        # Sales stats
│   └── inventory/        # Product CRUD
├── components/
│   ├── inventory/        # Table + form dialog
│   ├── register/         # ProductCard + CartPanel
│   └── layout/sidebar.tsx
├── store/
│   ├── cart-store.ts
│   ├── product-store.ts
│   └── order-store.ts
└── lib/
    ├── currency.ts       # PKR formatting
    ├── receipt.ts        # Print receipt
    └── supabase/         # Ready for Step 5
```

## Connect Supabase

Follow **`SUPABASE_SETUP.md`** for database schema, env vars, and auth wiring.

## Tech Stack

- Next.js 15 (App Router) · React 19 · TypeScript
- Tailwind CSS v4 · Lucide Icons
- Zustand · Supabase (optional, when connected)
