"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { productCategories } from "@/data/products";
import { useCartStore } from "@/store/cart-store";
import { useProductStore } from "@/store/product-store";
import { ProductCard } from "@/components/register/product-card";
import { CartPanel } from "@/components/register/cart-panel";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const products = useProductStore((s) => s.products);
  const getProduct = useProductStore((s) => s.getProduct);
  const addItem = useCartStore((s) => s.addItem);
  const cartItems = useCartStore((s) => s.items);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        category === "All" || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  const handleAddToCart = (productId: string) => {
    const product = getProduct(productId);
    if (!product || product.stock <= 0) return;

    const inCart = cartItems.find((i) => i.product.id === productId);
    const currentQty = inCart?.quantity ?? 0;
    if (currentQty >= product.stock) return;

    addItem(product);
  };

  return (
    <div className="flex h-full flex-col">
      <header className="border-b bg-white px-6 py-4">
        <h1 className="text-xl font-bold text-foreground">
          Billing / Register
        </h1>
        <p className="text-sm text-muted-foreground">
          Tap products to add to bill — مصنوعات پر کلک کریں
        </p>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <section className="flex flex-1 flex-col overflow-hidden p-4 md:p-6">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search products... / تلاش کریں"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-11 pl-10 text-base"
            />
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {productCategories.map((cat) => (
              <Button
                key={cat}
                variant={category === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full",
                  category === cat && "shadow-sm"
                )}
              >
                {cat}
              </Button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto pr-1">
            {filteredProducts.length === 0 ? (
              <p className="py-12 text-center text-muted-foreground">
                No products found. Add products in Inventory.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAdd={() => handleAddToCart(product.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <aside className="w-full max-w-sm shrink-0 border-l shadow-lg lg:max-w-md">
          <CartPanel />
        </aside>
      </div>
    </div>
  );
}
