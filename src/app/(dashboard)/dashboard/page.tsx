"use client";

import { useMemo } from "react";
import { TrendingUp, ShoppingBag, Banknote } from "lucide-react";
import { useOrderStore } from "@/store/order-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPKR } from "@/lib/currency";

function isToday(dateStr: string): boolean {
  const date = new Date(dateStr);
  const today = new Date();
  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

export default function DashboardPage() {
  const orders = useOrderStore((s) => s.orders);

  const { todaySales, todayOrders, weeklySales } = useMemo(() => {
    const today = orders.filter((o) => isToday(o.createdAt));
    const todaySales = today.reduce((sum, o) => sum + o.total, 0);
    const todayOrders = today.length;

    const days: { day: string; amount: number; dateKey: string }[] = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      days.push({
        day: d.toLocaleDateString("en-PK", { weekday: "short" }),
        amount: 0,
        dateKey: d.toISOString().slice(0, 10),
      });
    }
    orders.forEach((order) => {
      const dateKey = order.createdAt.slice(0, 10);
      const bucket = days.find((d) => d.dateKey === dateKey);
      if (bucket) bucket.amount += order.total;
    });

    return {
      todaySales,
      todayOrders,
      weeklySales: days.map(({ day, amount }) => ({ day, amount })),
    };
  }, [orders]);

  const maxSale = Math.max(...weeklySales.map((d) => d.amount), 1);
  const avgOrder =
    todayOrders > 0 ? Math.round(todaySales / todayOrders) : 0;

  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <header className="border-b bg-white px-6 py-4">
        <h1 className="text-xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Today&apos;s overview — آج کا خلاصہ
        </p>
      </header>

      <div className="space-y-6 p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Today&apos;s Sales
              </CardTitle>
              <Banknote className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">
                {formatPKR(todaySales)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Orders
              </CardTitle>
              <ShoppingBag className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{todayOrders}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Avg. Order Value
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{formatPKR(avgOrder)}</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Sales / ہفتہ وار فروخت</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-48 items-end justify-between gap-2">
              {weeklySales.map(({ day, amount }) => (
                <div
                  key={day}
                  className="flex flex-1 flex-col items-center gap-2"
                >
                  <span className="text-xs font-medium text-muted-foreground">
                    {amount > 0 ? formatPKR(amount) : "—"}
                  </span>
                  <div
                    className="w-full rounded-t-lg bg-primary transition-all"
                    style={{
                      height: `${(amount / maxSale) * 100}%`,
                      minHeight: amount > 0 ? "8px" : "4px",
                      opacity: amount > 0 ? 1 : 0.2,
                    }}
                  />
                  <span className="text-xs text-muted-foreground">{day}</span>
                </div>
              ))}
            </div>
            {todayOrders === 0 && (
              <p className="mt-4 text-center text-sm text-muted-foreground">
                Complete a sale on the Register to see live stats here.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
