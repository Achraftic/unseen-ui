/**
 * @title "Compact Navigation Rail"
 * @description "Slim vertical navigation rail featuring icon shortcuts, active indicators, and user profile avatar."
 */
"use client";

import * as React from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Boxes,
  Users,
  LineChart,
  Settings,
  HelpCircle,
} from "lucide-react";

const ICONS = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Boxes, label: "Inventory" },
  { icon: Users, label: "Customers" },
  { icon: LineChart, label: "Analytics" },
  { icon: Settings, label: "Settings" },
  { icon: HelpCircle, label: "Help Center" },
];

export default function SidebarCompact() {
  return (
    <div className="flex h-[440px] w-16 flex-col items-center justify-between rounded-2xl border border-border bg-card py-4">
      {/* Brand Icon */}
      <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-medium text-sm">
        S
      </div>

      {/* Center Nav Rail */}
      <nav className="flex flex-col items-center gap-2">
        {ICONS.map((item) => (
          <Link
            key={item.label}
            href="#"
            title={item.label}
            className={`flex size-10 items-center justify-center rounded-xl transition-colors ${
              item.active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <item.icon className="size-5" />
          </Link>
        ))}
      </nav>

      {/* User Avatar */}
      <div className="flex size-8 items-center justify-center rounded-full border border-border bg-muted text-xs font-medium text-foreground">
        A
      </div>
    </div>
  );
}
