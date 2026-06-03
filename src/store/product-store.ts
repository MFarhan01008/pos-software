import { create } from "zustand";
import { persist } from "zustand/middleware";
import { dummyProducts } from "@/data/products";
import type { Product, ProductFormData } from "@/types";

interface ProductState {
  products: Product[];
  addProduct: (data: ProductFormData) => Product;
  updateProduct: (id: string, data: ProductFormData) => void;
  deleteProduct: (id: string) => void;
  decrementStock: (items: { productId: string; quantity: number }[]) => void;
  getProduct: (id: string) => Product | undefined;
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const useProductStore = create<ProductState>()(
  persist(
    (set, get) => ({
      products: dummyProducts,

      addProduct: (data) => {
        const product: Product = { id: generateId(), ...data };
        set((state) => ({ products: [...state.products, product] }));
        return product;
      },

      updateProduct: (id, data) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...data } : p
          ),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        }));
      },

      decrementStock: (items) => {
        set((state) => ({
          products: state.products.map((product) => {
            const sold = items.find((i) => i.productId === product.id);
            if (!sold) return product;
            return {
              ...product,
              stock: Math.max(0, product.stock - sold.quantity),
            };
          }),
        }));
      },

      getProduct: (id) => get().products.find((p) => p.id === id),
    }),
    { name: "pak-pos-products" }
  )
);
