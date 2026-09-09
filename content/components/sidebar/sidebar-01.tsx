/**
 * @title "Application Dashboard Sidebar"
 * @description "Full modern application dashboard sidebar with navigation items, badge alerts, and user footer."
 */
"use client";

import * as React from "react";
import Link from "next/link";
import {
  Home,
  LayoutGrid,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Users,
  Bell,
  LogOut,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const NAV_ITEMS = [
  { title: "Overview", href: "#", icon: Home, active: true },
  { title: "Orders", href: "#", icon: ShoppingCart, badge: "12" },
  { title: "Products", href: "#", icon: ShoppingBag },
  { title: "Categories", href: "#", icon: LayoutGrid },
  { title: "Customers", href: "#", icon: Users },
  { title: "Notifications", href: "#", icon: Bell, badge: "3" },
  { title: "Settings", href: "#", icon: Settings },
];

export default function Sidebar01() {
  return (
    <div className="flex h-[520px] w-64 flex-col justify-between rounded-2xl border border-border bg-card p-4">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center gap-2.5 px-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-medium text-sm">
            S
          </div>
          <div>
            <h4 className="font-medium text-sm text-foreground">ShadowUI Cloud</h4>
            <span className="text-[11px] text-muted-foreground">Workspace v2.4</span>
          </div>
        </div>

        {/* Navigation Section */}
        <div className="space-y-1">
          <span className="px-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Platform
          </span>
          <nav className="mt-1 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                  item.active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <item.icon className="size-4" />
                  <span>{item.title}</span>
                </div>
                {item.badge && (
                  <Badge
                    variant={item.active ? "secondary" : "outline"}
                    className="h-4 px-1.5 text-[10px]"
                  >
                    {item.badge}
                  </Badge>
                )}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* User Footer */}
      <div className="border-t border-border pt-3">
        <div className="flex items-center justify-between rounded-xl p-2 hover:bg-muted/50">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-full bg-muted font-medium text-xs text-foreground">
              JD
            </div>
            <div className="text-left">
              <span className="block text-xs font-medium text-foreground">Jane Doe</span>
              <span className="block text-[10px] text-muted-foreground">jane@acme.inc</span>
            </div>
          </div>
          <button
            type="button"
            className="text-muted-foreground transition-colors hover:text-foreground"
            title="Log out"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
