"use client";

import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useProductStore } from "@/store/product-store";
import { useOrderStore } from "@/store/order-store";
import { formatPKR, DEFAULT_TAX_RATE } from "@/lib/currency";
import { printReceipt } from "@/lib/receipt";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export function CartPanel() {
  const items = useCartStore((s) => s.items);
  const taxEnabled = useCartStore((s) => s.taxEnabled);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const toggleTax = useCartStore((s) => s.toggleTax);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getTax = useCartStore((s) => s.getTax);
  const getTotal = useCartStore((s) => s.getTotal);
  const getItemCount = useCartStore((s) => s.getItemCount);

  const getProduct = useProductStore((s) => s.getProduct);
  const decrementStock = useProductStore((s) => s.decrementStock);
  const addOrder = useOrderStore((s) => s.addOrder);

  const subtotal = getSubtotal();
  const tax = getTax();
  const total = getTotal();
  const itemCount = getItemCount();

  const handleQuantityChange = (productId: string, newQty: number) => {
    const product = getProduct(productId);
    if (!product) return;
    if (newQty > product.stock) return;
    updateQuantity(productId, newQty);
  };

  const handleCheckout = () => {
    if (items.length === 0) return;

    const orderItems = items.map((item) => ({
      productId: item.product.id,
      productName: item.product.name,
      unitPrice: item.product.price,
      quantity: item.quantity,
    }));

    const order = addOrder({
      subtotal,
      tax,
      total,
      itemCount,
      items: orderItems,
    });

    decrementStock(
      orderItems.map((i) => ({ productId: i.productId, quantity: i.quantity }))
    );

    printReceipt(order);
    clearCart();
  };

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center justify-between border-b px-5 py-4">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold">Current Bill</h2>
          <span className="text-sm text-muted-foreground">/ بل</span>
        </div>
        {items.length > 0 && (
          <Badge variant="secondary">{itemCount} items</Badge>
        )}
      </div>

      <ScrollArea className="flex-1 px-3">
        {items.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center text-center text-muted-foreground">
            <ShoppingBag className="mb-3 h-10 w-10 opacity-30" />
            <p className="font-medium">No items yet</p>
            <p className="text-sm">Tap a product to add it</p>
            <p className="mt-1 text-xs">مصنوعات پر کلک کریں</p>
          </div>
        ) : (
          <ul className="space-y-2 py-3">
            {items.map((item) => {
              const liveProduct = getProduct(item.product.id);
              const maxStock = liveProduct?.stock ?? item.product.stock;

              return (
                <li
                  key={item.product.id}
                  className="rounded-xl border bg-background p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{item.product.icon}</span>
                      <div>
                        <p className="text-sm font-semibold leading-tight">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatPKR(item.product.price)} each
                        </p>
                      </div>
                    </div>
                    <p className="shrink-0 text-sm font-bold text-primary">
                      {formatPKR(item.product.price * item.quantity)}
                    </p>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() =>
                          handleQuantityChange(
                            item.product.id,
                            item.quantity - 1
                          )
                        }
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </Button>
                      <span className="w-8 text-center text-sm font-bold">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        disabled={item.quantity >= maxStock}
                        onClick={() =>
                          handleQuantityChange(
                            item.product.id,
                            item.quantity + 1
                          )
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => removeItem(item.product.id)}
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </ScrollArea>

      <div className="border-t bg-slate-50 p-5">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium">{formatPKR(subtotal)}</span>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={toggleTax}
              className="text-muted-foreground underline-offset-2 hover:underline"
            >
              Tax ({Math.round(DEFAULT_TAX_RATE * 100)}%){" "}
              {taxEnabled ? "✓" : "(off)"}
            </button>
            <span className="font-medium">{formatPKR(tax)}</span>
          </div>

          <Separator />

          <div className="flex justify-between text-base">
            <span className="font-bold">Grand Total / کل رقم</span>
            <span className="text-xl font-bold text-primary">
              {formatPKR(total)}
            </span>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <Button
            size="xl"
            className="w-full text-base font-bold shadow-md"
            disabled={items.length === 0}
            onClick={handleCheckout}
          >
            Checkout / Print Receipt
          </Button>
          {items.length > 0 && (
            <Button variant="outline" className="w-full" onClick={clearCart}>
              Clear Bill / بل صاف کریں
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
