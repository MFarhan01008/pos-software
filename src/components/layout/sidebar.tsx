"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  LogOut,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
    labelUr: "ڈیش بورڈ",
    icon: LayoutDashboard,
  },
  {
    href: "/register",
    label: "Billing",
    labelUr: "بل / رجسٹر",
    icon: ShoppingCart,
  },
  {
    href: "/inventory",
    label: "Inventory",
    labelUr: "اسٹاک",
    icon: Package,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r bg-white">
      {/* Shop branding */}
      <div className="flex items-center gap-3 px-5 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Store className="h-5 w-5" />
        </div>
        <div>
          <p className="text-base font-bold text-foreground">Pak POS</p>
          <p className="text-xs text-muted-foreground">Point of Sale</p>
        </div>
      </div>

      <Separator />

      {/* Main navigation — large touch targets for easy tapping */}
      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <div className="flex flex-col">
                <span>{item.label}</span>
                <span
                  className={cn(
                    "text-xs font-normal",
                    isActive ? "text-primary-foreground/80" : "text-muted-foreground"
                  )}
                >
                  {item.labelUr}
                </span>
              </div>
            </Link>
          );
        })}
      </nav>

      <Separator />

      {/* Logout — will connect to Supabase auth later */}
      <div className="p-3">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 px-4 py-3 text-muted-foreground hover:text-destructive"
          asChild
        >
          <Link href="/login">
            <LogOut className="h-5 w-5" />
            <span>Logout / لاگ آؤٹ</span>
          </Link>
        </Button>
      </div>
    </aside>
  );
}
