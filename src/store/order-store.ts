import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Order, OrderItem } from "@/types";

interface AddOrderInput {
  subtotal: number;
  tax: number;
  total: number;
  itemCount: number;
  items: OrderItem[];
}

interface OrderState {
  orders: Order[];
  addOrder: (input: AddOrderInput) => Order;
  getTodayOrders: () => Order[];
  getTodaySales: () => number;
  getTodayOrderCount: () => number;
  getWeeklySales: () => { day: string; amount: number }[];
}

function generateOrderId(): string {
  return `ORD-${Date.now().toString(36).toUpperCase()}`;
}

function isToday(dateStr: string): boolean {
  const date = new Date(dateStr);
  const today = new Date();
  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

function getDayLabel(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-PK", { weekday: "short" });
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],

      addOrder: (input) => {
        const order: Order = {
          id: generateOrderId(),
          ...input,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ orders: [order, ...state.orders] }));
        return order;
      },

      getTodayOrders: () => get().orders.filter((o) => isToday(o.createdAt)),

      getTodaySales: () =>
        get()
          .getTodayOrders()
          .reduce((sum, o) => sum + o.total, 0),

      getTodayOrderCount: () => get().getTodayOrders().length,

      getWeeklySales: () => {
        const days: { day: string; amount: number; dateKey: string }[] = [];
        const today = new Date();

        for (let i = 6; i >= 0; i--) {
          const d = new Date(today);
          d.setDate(today.getDate() - i);
          const dateKey = d.toISOString().slice(0, 10);
          days.push({
            day: d.toLocaleDateString("en-PK", { weekday: "short" }),
            amount: 0,
            dateKey,
          });
        }

        get().orders.forEach((order) => {
          const dateKey = order.createdAt.slice(0, 10);
          const bucket = days.find((d) => d.dateKey === dateKey);
          if (bucket) bucket.amount += order.total;
        });

        return days.map(({ day, amount }) => ({ day, amount }));
      },
    }),
    { name: "pak-pos-orders" }
  )
);
