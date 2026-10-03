/**
 * @title "Application Dashboard Sidebar"
 * @description "Collapsible application dashboard sidebar featuring expandable navigation items, compact rail toggle, animated width transitions, and responsive user profile."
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
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  return (
    <div className="flex w-full min-h-screen flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs md:flex-row">
      {/* Sidebar with slide animation */}
      <aside
        className={cn(
          "flex h-screen flex-col justify-between border-b border-border bg-card transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:border-r md:border-b-0 shrink-0",
          isCollapsed ? "w-full md:w-16 p-3 items-center" : "w-full md:w-64 p-4",
        )}>
        <div className={cn("space-y-6", isCollapsed && "w-full flex flex-col items-center")}>
          {/* Brand Header */}
          <div
            className={cn(
              "flex w-full transition-all duration-300",
              isCollapsed
                ? "flex-col items-center gap-3 px-0"
                : "items-center justify-between gap-2 px-1",
            )}>
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary font-medium text-primary-foreground text-sm shadow-xs">
                U
              </div>
              {!isCollapsed && (
                <div className="flex-1 overflow-hidden">
                  <h4 className="font-medium text-foreground text-sm leading-tight truncate">
                    UnseenUI Cloud
                  </h4>
                  <span className="text-[11px] text-muted-foreground block truncate">
                    Workspace v2.4
                  </span>
                </div>
              )}
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setIsCollapsed((prev) => !prev)}
              className="size-8 shrink-0 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}>
              {isCollapsed ? (
                <PanelLeftOpen className="size-4" />
              ) : (
                <PanelLeftClose className="size-4" />
              )}
            </Button>
          </div>

          {/* Navigation Section */}
          <div className={cn("w-full space-y-1", isCollapsed && "flex flex-col items-center")}>
            {!isCollapsed && (
              <div className="px-2 font-medium text-[10px] text-muted-foreground uppercase tracking-wider">
                Platform
              </div>
            )}
            <nav
              className={cn("mt-1 space-y-1", isCollapsed && "w-full flex flex-col items-center")}>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  title={item.title}
                  aria-label={item.title}
                  className={cn(
                    "flex items-center rounded-lg font-medium text-xs transition-colors",
                    isCollapsed
                      ? "size-10 justify-center p-0"
                      : "w-full justify-between px-3 py-2.5 gap-2.5",
                    item.active
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}>
                  <item.icon className="size-4.5 shrink-0" />
                  {!isCollapsed && (
                    <div className="flex flex-1 items-center justify-between overflow-hidden">
                      <span className="truncate">{item.title}</span>
                      {item.badge && (
                        <Badge
                          variant={item.active ? "secondary" : "outline"}
                          className="h-4 px-1.5 text-[10px] shrink-0 ml-1.5">
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                  )}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* User Footer */}
        <div
          className={cn(
            "w-full pt-2 border-t border-border/50",
            isCollapsed && "flex justify-center",
          )}>
          <div
            className={cn(
              "flex items-center rounded-xl transition-colors hover:bg-muted/50",
              isCollapsed ? "size-10 justify-center p-0" : "w-full justify-between p-2",
            )}>
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted font-medium text-foreground text-xs">
              JD
            </div>
            {!isCollapsed && (
              <>
                <div className="flex-1 overflow-hidden ml-2.5 text-left">
                  <span className="block font-medium text-foreground text-xs leading-tight truncate">
                    Jane Doe
                  </span>
                  <span className="block text-[10px] text-muted-foreground truncate">
                    jane@acme.inc
                  </span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-7 shrink-0 text-muted-foreground hover:text-foreground"
                  aria-label="Log out"
                  title="Log out">
                  <LogOut className="size-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      </aside>

      {/* Main Dashboard Preview with Skeleton Placeholders */}
      <main className="flex flex-1 flex-col gap-4 p-4 sm:p-6 overflow-y-auto transition-all duration-300">
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-1">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setIsCollapsed((prev) => !prev)}
              className="size-8 md:hidden"
              aria-label="Toggle sidebar">
              <PanelLeftOpen className="size-4" />
            </Button>
            <div className="h-4 w-28 rounded-md bg-muted/80" />
          </div>
          <div className="flex items-center gap-2">
            <div className="size-7 rounded-lg bg-muted/80" />
            <div className="size-7 rounded-lg bg-muted/80" />
          </div>
        </div>

        {/* Skeleton Squares */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="aspect-video rounded-xl border border-border/60 bg-muted/30" />
          <div className="aspect-video rounded-xl border border-border/60 bg-muted/30" />
          <div className="aspect-video rounded-xl border border-border/60 bg-muted/30" />
        </div>

        {/* Extended Content Placeholder */}
        <div className="min-h-[220px] flex-1 rounded-xl border border-border/60 bg-muted/20" />
      </main>
    </div>
  );
}
