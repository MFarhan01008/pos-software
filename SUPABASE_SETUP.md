# Supabase Setup Guide (Step 5)

Follow these steps when you're ready to connect Pak POS to your Supabase project.

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Note your **Project URL** and **anon public key** from Settings → API.

## 2. Environment Variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 3. Database Schema

Run this SQL in the Supabase SQL Editor:

```sql
-- Products table
create table products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price integer not null,          -- store in PKR (whole rupees)
  category text not null,
  stock integer not null default 0,
  icon text default '📦',
  image_url text,
  created_at timestamptz default now()
);

-- Orders table
create table orders (
  id uuid primary key default gen_random_uuid(),
  subtotal integer not null,
  tax integer not null default 0,
  total integer not null,
  item_count integer not null,
  created_at timestamptz default now()
);

-- Order line items
create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id),
  product_name text not null,
  unit_price integer not null,
  quantity integer not null
);

-- Row Level Security (enable after testing)
alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

-- Allow authenticated users full access (adjust for your roles)
create policy "Auth users manage products" on products
  for all using (auth.role() = 'authenticated');

create policy "Auth users manage orders" on orders
  for all using (auth.role() = 'authenticated');

create policy "Auth users manage order_items" on order_items
  for all using (auth.role() = 'authenticated');
```

## 4. Install Supabase Client

```bash
npm install @supabase/supabase-js @supabase/ssr
```

## 5. Create Supabase Client Files

**`src/lib/supabase/client.ts`** (browser):

```typescript
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

**`src/lib/supabase/server.ts`** (server components):

```typescript
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        },
      },
    }
  );
}
```

## 6. Wire Up Auth (Login Page)

In `src/app/login/page.tsx`, replace the demo redirect with:

```typescript
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();
const { error } = await supabase.auth.signInWithPassword({ email, password });
if (error) { /* show error */ return; }
router.push("/register");
```

Add middleware to protect dashboard routes — see [Supabase Next.js Auth docs](https://supabase.com/docs/guides/auth/server-side/nextjs).

## 7. Replace Dummy Data

| File | Change |
|------|--------|
| `src/app/(dashboard)/register/page.tsx` | Fetch products from `supabase.from('products').select('*')` |
| `src/components/register/cart-panel.tsx` | On checkout, insert into `orders` + `order_items`, decrement stock |
| `src/app/(dashboard)/dashboard/page.tsx` | Aggregate today's sales from `orders` |
| `src/app/(dashboard)/inventory/page.tsx` | CRUD via Supabase |

## 8. Seed Sample Products

```sql
insert into products (name, price, category, stock, icon) values
  ('Chai (Cup)', 80, 'Beverages', 999, '☕'),
  ('Samosa (2 pcs)', 100, 'Snacks', 40, '🥟'),
  ('Biryani (Half)', 280, 'Meals', 15, '🍛');
-- ... copy remaining items from src/data/products.ts
```

## 9. Optional: Real-time Stock

Subscribe to product changes so multiple registers stay in sync:

```typescript
supabase
  .channel("products")
  .on("postgres_changes", { event: "*", schema: "public", table: "products" }, handler)
  .subscribe();
```

---

Once connected, remove or keep `src/data/products.ts` as a fallback for offline demo mode.
