/**
 * @title "App Sidebar"
 * @description "Collapsible application dashboard sidebar using shadcn's icon-rail transition, smooth drawer easing, tooltips, and minimal skeleton canvas."
 */
"use client";

import * as React from "react";
import {
  Bell,
  Home,
  LayoutGrid,
  LogOut,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Users,
} from "lucide-react";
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
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const NAV_ITEMS = [
  { title: "Overview", icon: Home },
  { title: "Orders", icon: ShoppingCart, badge: "12" },
  { title: "Products", icon: ShoppingBag },
  { title: "Categories", icon: LayoutGrid },
  { title: "Customers", icon: Users },
  { title: "Notifications", icon: Bell, badge: "3" },
  { title: "Settings", icon: Settings },
];

const UnseenLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100.21 108.89"
    fill="currentColor"
    aria-hidden="true"
    {...props}>
    <path d="M53.71.72c-1.64-.96-3.66-.96-5.3,0l-25.19,14.74,49.26,28.78v58.27l25.13-14.7c1.61-.94,2.6-2.66,2.6-4.53V27.93L53.71.72Z" />
    <path d="M23.27,30.91L0,44.28l36.57,21.36v43.25l23.22-13.35c1.19-.7,1.93-1.98,1.93-3.36v-41.08L27.2,30.91c-1.21-.71-2.72-.71-3.93,0Z" />
    <polygon points="25.5 100.82 25.5 71.64 .56 86.23 25.5 100.82" />
  </svg>
);

function AppSidebarPanel({
  activeItem,
  onSelectItem,
}: {
  activeItem: string;
  onSelectItem: (title: string) => void;
}) {
  return (
    <Sidebar
      collapsible="icon"
      className="[&_[data-sidebar=sidebar]]:bg-secondary dark:[&_[data-sidebar=sidebar]]:bg-sidebar absolute inset-y-0 left-0 h-full border-r-0">
      {/* Brand Header */}
      <SidebarHeader className="p-2">
        <div className="flex h-10 items-center gap-2.5 overflow-hidden px-0">
          <div className="bg-primary text-primary-foreground flex size-8 shrink-0 items-center justify-center rounded-lg">
            <UnseenLogo className="size-4" />
          </div>
          <div className="min-w-0 flex-1 overflow-hidden whitespace-nowrap transition-opacity duration-[220ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[collapsible=icon]:pointer-events-none group-data-[collapsible=icon]:opacity-0 motion-reduce:transition-none">
            <h4 className="text-foreground truncate text-sm leading-tight font-medium">UnseenUI</h4>
            <span className="text-muted-foreground block truncate text-xs">Workspace</span>
          </div>
        </div>
      </SidebarHeader>

      {/* Navigation Section */}
      <SidebarContent className="overflow-x-hidden">
        <SidebarGroup className="p-2 pt-1">
          <SidebarGroupLabel className="text-muted-foreground text-xs font-medium">
            Platform
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeItem === item.title;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      type="button"
                      isActive={isActive}
                      tooltip={item.title}
                      onClick={() => onSelectItem(item.title)}
                      className={
                        isActive
                          ? "data-[active=true]:bg-card data-[active=true]:text-foreground dark:data-[active=true]:bg-accent-strong dark:data-[active=true]:text-foreground cursor-pointer rounded-lg data-[active=true]:shadow-none"
                          : "text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong/60 [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-card cursor-pointer rounded-lg"
                      }>
                      <item.icon aria-hidden="true" className="size-4 shrink-0" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                    {item.badge && (
                      <SidebarMenuBadge className="text-muted-foreground text-xs font-normal tabular-nums">
                        {item.badge}
                      </SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* User Footer */}
      <SidebarFooter className="p-2">
        <div className="flex h-10 items-center gap-2.5 overflow-hidden rounded-lg">
          <div className="bg-card text-foreground dark:bg-accent-strong flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-medium">
            JD
          </div>
          <div className="min-w-0 flex-1 overflow-hidden text-left whitespace-nowrap transition-opacity duration-[220ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[collapsible=icon]:pointer-events-none group-data-[collapsible=icon]:opacity-0 motion-reduce:transition-none">
            <span className="text-foreground block truncate text-xs leading-tight font-medium">
              Jane Doe
            </span>
            <span className="text-muted-foreground block truncate text-xs">jane@acme.inc</span>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong/60 [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-card shrink-0 rounded-lg transition-opacity duration-[220ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[collapsible=icon]:pointer-events-none group-data-[collapsible=icon]:opacity-0 motion-reduce:transition-none"
            aria-label="Log out"
            title="Log out">
            <LogOut aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

function DashboardContent({ activeItem }: { activeItem: string }) {
  return (
    <main className="bg-card flex min-w-0 flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-6">
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <SidebarTrigger
            className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-secondary [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong size-8 shrink-0 rounded-lg"
            aria-label="Toggle sidebar"
          />
          <h2 className="text-foreground truncate text-sm font-medium">{activeItem}</h2>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-secondary dark:bg-sidebar size-7 rounded-lg" />
          <div className="bg-secondary dark:bg-sidebar size-7 rounded-lg" />
        </div>
      </div>

      {/* Content Skeletons */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <div className="bg-secondary/70 dark:bg-sidebar aspect-video rounded-lg" />
        <div className="bg-secondary/70 dark:bg-sidebar aspect-video rounded-lg" />
        <div className="bg-secondary/70 dark:bg-sidebar aspect-video rounded-lg" />
      </div>

      <div className="bg-secondary/50 dark:bg-sidebar/80 min-h-[220px] flex-1 rounded-lg" />
    </main>
  );
}

export default function AppSidebar() {
  const [activeItem, setActiveItem] = React.useState("Overview");

  return (
    <div className="bg-card text-card-foreground relative h-[min(560px,100dvh)] w-full overflow-hidden rounded-xl shadow-none sm:h-[640px]">
      <SidebarProvider defaultOpen={true} className="h-full min-h-0">
        <AppSidebarPanel activeItem={activeItem} onSelectItem={setActiveItem} />
        <DashboardContent activeItem={activeItem} />
      </SidebarProvider>
    </div>
  );
}
