import { create } from "zustand";
import type { CartItem, Product } from "@/types";
import { DEFAULT_TAX_RATE } from "@/lib/currency";

interface CartState {
  items: CartItem[];
  taxEnabled: boolean;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleTax: () => void;
  getSubtotal: () => number;
  getTax: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  taxEnabled: true,

  addItem: (product) => {
    set((state) => {
      const existing = state.items.find((i) => i.product.id === product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return { items: [...state.items, { product, quantity: 1 }] };
    });
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((i) => i.product.id !== productId),
    }));
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    set((state) => ({
      items: state.items.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      ),
    }));
  },

  clearCart: () => set({ items: [] }),

  toggleTax: () => set((state) => ({ taxEnabled: !state.taxEnabled })),

  getSubtotal: () =>
    get().items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    ),

  getTax: () => {
    const { taxEnabled } = get();
    if (!taxEnabled) return 0;
    return Math.round(get().getSubtotal() * DEFAULT_TAX_RATE);
  },

  getTotal: () => get().getSubtotal() + get().getTax(),

  getItemCount: () =>
    get().items.reduce((sum, item) => sum + item.quantity, 0),
}));
