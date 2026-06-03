"use client";

import type { Product } from "@/types";
import { formatPKR } from "@/lib/currency";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const outOfStock = product.stock <= 0;

  return (
    <button
      type="button"
      disabled={outOfStock}
      onClick={() => onAdd(product)}
      className={cn(
        "group flex flex-col items-center rounded-xl border bg-white p-4 text-center shadow-sm transition-all",
        "hover:border-primary hover:shadow-md active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        outOfStock && "cursor-not-allowed opacity-50"
      )}
    >
      {/* Product icon placeholder — replace with image URL from Supabase later */}
      <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-3xl">
        {product.icon}
      </div>

      <p className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-foreground">
        {product.name}
      </p>

      <p className="mt-1 text-lg font-bold text-primary">
        {formatPKR(product.price)}
      </p>

      {outOfStock ? (
        <Badge variant="destructive" className="mt-2">
          Out of Stock
        </Badge>
      ) : product.stock < 10 ? (
        <Badge variant="secondary" className="mt-2">
          {product.stock} left
        </Badge>
      ) : null}
    </button>
  );
}
