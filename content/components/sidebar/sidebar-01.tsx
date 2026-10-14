/**
 * @title "Application Dashboard Sidebar"
 * @description "Collapsible application dashboard sidebar featuring expandable navigation items, compact rail toggle, animated width transitions, and responsive user profile."
 */
"use client";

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
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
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

function AppSidebar() {
  const { state, toggleSidebar } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar
      collapsible="icon"
      className="relative z-0 h-full border-border border-r bg-card text-card-foreground [&_[data-slot=sidebar-container]]:relative [&_[data-slot=sidebar-container]]:inset-auto [&_[data-slot=sidebar-container]]:h-full [&_[data-slot=sidebar-container]]:w-full [&_[data-slot=sidebar-gap]]:hidden">
      {/* Brand Header */}
      <SidebarHeader className="p-4 pb-2">
        <div
          className={cn(
            "flex w-full items-center transition-all duration-300",
            isCollapsed ? "flex-col items-center gap-3 px-0" : "justify-between gap-2 px-1",
          )}>
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary font-medium text-primary-foreground text-sm shadow-xs">
              U
            </div>
            {!isCollapsed && (
              <div className="flex-1 overflow-hidden">
                <h4 className="truncate font-medium text-foreground text-sm leading-tight">
                  UnseenUI Cloud
                </h4>
                <span className="block truncate text-[11px] text-muted-foreground">
                  Workspace v2.4
                </span>
              </div>
            )}
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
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
      </SidebarHeader>

      {/* Navigation Section */}
      <SidebarContent className="px-2 py-0">
        <SidebarGroup className="p-0">
          {!isCollapsed && (
            <SidebarGroupLabel className="px-3 font-medium text-[10px] text-muted-foreground uppercase tracking-wider">
              Platform
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent className="mt-1">
            <SidebarMenu className={cn("space-y-1", isCollapsed && "items-center")}>
              {NAV_ITEMS.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={item.active}
                    tooltip={item.title}
                    className={cn(
                      "flex items-center rounded-lg font-medium text-xs transition-colors",
                      isCollapsed
                        ? "size-10 justify-center p-0"
                        : "h-auto w-full justify-between px-3 py-2.5",
                      item.active
                        ? "bg-primary text-primary-foreground shadow-xs hover:bg-primary/95 hover:text-primary-foreground data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}>
                    <Link href={item.href} aria-label={item.title}>
                      <item.icon className="size-4.5 shrink-0" />
                      {!isCollapsed && (
                        <div className="flex flex-1 items-center justify-between overflow-hidden">
                          <span className="truncate">{item.title}</span>
                          {item.badge && (
                            <Badge
                              variant={item.active ? "secondary" : "outline"}
                              className="ml-1.5 h-4 shrink-0 px-1.5 text-[10px]">
                              {item.badge}
                            </Badge>
                          )}
                        </div>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* User Footer */}
      <SidebarFooter className="border-border/50 border-t p-3">
        <div
          className={cn(
            "flex items-center rounded-xl transition-colors hover:bg-muted/50",
            isCollapsed ? "mx-auto size-10 justify-center p-0" : "w-full justify-between p-2",
          )}>
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted font-medium text-foreground text-xs">
            JD
          </div>
          {!isCollapsed && (
            <>
              <div className="ml-2.5 flex-1 overflow-hidden text-left">
                <span className="block truncate font-medium text-foreground text-xs leading-tight">
                  Jane Doe
                </span>
                <span className="block truncate text-[10px] text-muted-foreground">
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
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

function DashboardContent() {
  const { toggleSidebar } = useSidebar();

  return (
    <main className="flex flex-1 flex-col gap-4 overflow-y-auto p-3 transition-all duration-300 sm:p-6">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-1">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={toggleSidebar}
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
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <div className="aspect-video rounded-xl border border-border/60 bg-muted/30" />
        <div className="aspect-video rounded-xl border border-border/60 bg-muted/30" />
        <div className="aspect-video rounded-xl border border-border/60 bg-muted/30" />
      </div>

      {/* Extended Content Placeholder */}
      <div className="min-h-[220px] flex-1 rounded-xl border border-border/60 bg-muted/20" />
    </main>
  );
}

export default function Sidebar01() {
  return (
    <div className="min-h-[500px] w-full overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-xs sm:min-h-screen">
      <SidebarProvider defaultOpen={true} className="min-h-[500px] sm:min-h-screen">
        <div className="flex min-h-[500px] w-full flex-col sm:min-h-screen md:flex-row">
          <AppSidebar />
          <DashboardContent />
        </div>
      </SidebarProvider>
    </div>
  );
}
