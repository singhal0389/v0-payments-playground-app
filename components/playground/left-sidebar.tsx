"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  CreditCard,
  Wallet,
  Palette,
  TestTube2,
  CircleDollarSign,
} from "lucide-react";

/**
 * Left Sidebar Navigation Component
 * Provides navigation between the three main routes:
 * 1. Card Checkout
 * 2. PayPal Checkout
 * 3. Wallet & Appearance
 */

const navItems = [
  {
    href: "/",
    label: "Card Checkout",
    icon: CreditCard,
    description: "Test card payment flows",
  },
  {
    href: "/paypal",
    label: "PayPal Checkout",
    icon: CircleDollarSign,
    description: "Test PayPal integration",
  },
  {
    href: "/wallet",
    label: "Wallet & Appearance",
    icon: Wallet,
    description: "Manage saved methods & styling",
  },
];

export function LeftSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-border bg-sidebar flex flex-col h-full">
      {/* Logo / Brand */}
      <div className="p-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <TestTube2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-semibold text-sidebar-foreground text-sm">
              Payments Lab
            </h1>
            <p className="text-xs text-muted-foreground">
              Orchestration Playground
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                    "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground/80"
                  )}
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm truncate">{item.label}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Palette className="w-4 h-4" />
          <span>Developer Testing Mode</span>
        </div>
      </div>
    </aside>
  );
}
