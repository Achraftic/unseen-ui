/**
 * @title "Administrative Dashboard Layout"
 * @description "Complete responsive dashboard layout featuring a collapsible navigation sidebar, top control bar, interactive stat metrics, project progression trackers, and analytics overview."
 */
"use client";

import * as React from "react";
import {
  Bell,
  BriefcaseBusiness,
  Calendar,
  Code,
  CreditCard,
  Dices,
  FileText,
  Home,
  LogOut,
  MessageSquare,
  MoreVertical,
  Plus,
  Search,
  Settings,
  UserCircle,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

// Exact data from portfolio-v2
const stats = [
  { label: "Projects", value: 12, icon: Code, change: "+2", trend: "up" },
  { label: "Blog Posts", value: 8, icon: FileText, change: "+1", trend: "up" },
  {
    label: "Messages",
    value: 23,
    icon: MessageSquare,
    change: "+5",
    trend: "up",
  },
  { label: "Skills", value: 15, icon: Users, change: "0", trend: "neutral" },
];

const _recentProjects = [
  {
    name: "Personal Portfolio",
    status: "completed",
    progress: 100,
    lastUpdated: "2 hours ago",
  },
  {
    name: "E-commerce Dashboard",
    status: "in-progress",
    progress: 75,
    lastUpdated: "1 day ago",
  },
  {
    name: "Blog Platform",
    status: "in-progress",
    progress: 45,
    lastUpdated: "3 days ago",
  },
  {
    name: "Mobile App UI",
    status: "planning",
    progress: 10,
    lastUpdated: "1 week ago",
  },
];

const _notifications = [
  {
    type: "success",
    message: "Portfolio deployment successful",
    time: "5 min ago",
  },
  {
    type: "info",
    message: 'New comment on "React Best Practices"',
    time: "1 hour ago",
  },
  {
    type: "warning",
    message: "SSL certificate expires in 7 days",
    time: "2 hours ago",
  },
];

const _upcomingTasks = [
  { task: "Review pull request #42", priority: "high", due: "Today" },
  { task: "Update portfolio images", priority: "medium", due: "Tomorrow" },
  { task: "Write blog post about Next.js", priority: "low", due: "This week" },
];

const sidebarItems = [
  { title: "Home", icon: Home },
  { title: "Skill", icon: Dices },
  { title: "Project", icon: BriefcaseBusiness },
  { title: "Search", icon: Search },
  { title: "Settings", icon: Settings },
];

function NavUser() {
  const { isMobile, state } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            asChild
            className="inset-shadow-sm bg-sidebar-accent dark:inset-shadow-white/5">
            <SidebarMenuButton
              size="lg"
              className={cn(
                "data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground",
                state === "collapsed" && "justify-center p-0",
              )}>
              <Avatar className="size-8 shrink-0 rounded-lg grayscale">
                <AvatarImage src="https://github.com/shadcn.png" alt="Achraf Tichirra" />
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>

              <div
                className={cn(
                  "grid flex-1 text-left text-sm leading-tight",
                  state === "collapsed" && "hidden",
                )}>
                <span className="truncate font-medium text-sidebar-foreground text-xs">
                  Achraf Tichirra
                </span>
                <span className="truncate text-[10px] text-muted-foreground">
                  achraftichirra3@gmail.com
                </span>
              </div>

              <MoreVertical
                className={cn(
                  "ml-auto size-4 text-muted-foreground",
                  state === "collapsed" && "hidden",
                )}
              />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}>
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-2 py-1.5 text-left text-sm">
                <Avatar className="size-8 rounded-lg">
                  <AvatarImage src="https://github.com/shadcn.png" alt="Achraf Tichirra" />
                  <AvatarFallback className="rounded-lg">CN</AvatarFallback>
                </Avatar>

                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium text-sidebar-foreground text-xs">
                    Achraf Tichirra
                  </span>
                  <span className="truncate text-[10px] text-muted-foreground">
                    achraftichirra3@gmail.com
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuItem>
                <UserCircle className="mr-2 size-4" />
                Account
              </DropdownMenuItem>

              <DropdownMenuItem>
                <CreditCard className="mr-2 size-4" />
                Billing
              </DropdownMenuItem>

              <DropdownMenuItem>
                <Bell className="mr-2 size-4" />
                Notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem className="text-destructive">
              <LogOut className="mr-2 size-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

function AppSidebar({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}) {
  const { state } = useSidebar();
  const [searchQuery, setSearchQuery] = React.useState("");

  return (
    <Sidebar collapsible="icon" className="relative h-full border-none">
      <SidebarContent className="border-none bg-sidebar py-4 shadow-none">
        <SidebarGroup>
          <div
            className={cn(
              "flex items-center",
              state === "collapsed" ? "mb-4 w-full justify-center" : "gap-2",
            )}>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#FB4623] text-white">
              <svg
                viewBox="0 0 103.45 85.18"
                className="size-4"
                fill="currentColor"
                aria-label="Panel logo">
                <path
                  fillRule="evenodd"
                  d="M0,31.72v-13.37c10.12,0,18.27-8.15,18.27-18.35h13.37C31.64,17.56,17.49,31.72,0,31.72h0Z"
                />
                <path
                  fillRule="evenodd"
                  d="M71.74,0h13.37c0,10.2,8.22,18.35,18.35,18.35v13.37c-17.48,0-31.71-14.16-31.71-31.72Z"
                />
                <path
                  fillRule="evenodd"
                  d="M51.73,67.7c-13.99,10.68-31.4,17.16-50.38,17.48H0v-13.37c16.13,0,31.08-5.3,43.02-14.32,3.24-3.09,6.09-6.49,8.7-10.04,2.54,3.55,5.46,6.95,8.62,10.04,12.02,9.01,26.97,14.32,43.1,14.32v13.28l-1.42.08c-18.9-.32-36.31-6.81-50.3-17.48h0Z"
                />
                <path
                  fillRule="evenodd"
                  d="M61.46,40.66c-3.47-3.57-6.49-7.68-8.94-12.02-.31-.48-.56-.95-.79-1.43-.23.48-.56.95-.79,1.43C40.97,46.43,21.84,58.45,0,58.45v-13.37C24.84,45.08,45.01,24.92,45.01.01h13.37c0,10.19,3.4,19.53,9.01,27.04,8.22,11,21.35,18.03,36.07,18.03v13.37c-16.45,0-31.4-6.81-42-17.79h0Z"
                />
              </svg>
            </span>
            <div className={cn("text-center text-lg", state === "collapsed" && "hidden")}>
              <h2 className="font-normal text-sidebar-foreground">Admin Panel</h2>
            </div>
          </div>

          {/* Search Bar with SidebarInput */}
          <div className={cn("mt-2 mb-5 w-full", state === "collapsed" && "hidden")}>
            <SidebarGroup className="w-full p-0">
              <SidebarGroupContent className="relative">
                <SidebarInput
                  id="search"
                  placeholder="Search the docs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 border-none bg-background pl-8 text-foreground text-xs shadow-none"
                />
                <Search className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 select-none text-muted-foreground/60" />
              </SidebarGroupContent>
            </SidebarGroup>
          </div>

          {/* Menu Items with SidebarMenu & SidebarMenuButton */}
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.title;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={isActive}
                      onClick={() => setActiveTab(item.title)}
                      tooltip={item.title}>
                      <Icon className="size-4 shrink-0" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between bg-sidebar px-3 py-3 sm:px-5.5 sm:py-4">
      <SidebarTrigger />
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" className="px-2.5 sm:px-3">
          <Plus className="size-4" />
          <span className="hidden sm:inline">New Project</span>
        </Button>
        <Button size="icon-sm" variant="outline">
          <Bell className="size-4" />
        </Button>

        <DropdownMenu modal={false}>
          <DropdownMenuTrigger className="cursor-pointer" asChild>
            <Avatar className="size-8">
              <AvatarImage src="https://github.com/shadcn.png" alt="Achraf" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Keyboard shortcuts</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              <LogOut className="mr-2 size-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export default function SidebarDashboard01() {
  const [activeTab, setActiveTab] = React.useState("Home");

  return (
    <div className="relative w-full max-w-full overflow-hidden rounded-3xl bg-sidebar text-sidebar-foreground">
      <SidebarProvider defaultOpen={true} className="min-h-[600px] sm:min-h-[880px]">
        <AppSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="w-full flex-1 overflow-hidden bg-sidebar">
          <Header />

          {/* Dashboard Container with Inset Shadow White */}
          <div className="mt-2 px-2 pb-4 sm:px-4">
            <div className="@container inset-shadow-sm inset-shadow-white min-h-[500px] rounded-3xl bg-background px-3.5 py-6 sm:min-h-screen sm:rounded-4xl sm:px-6 md:px-10 dark:inset-shadow-white/20">
              <div className="space-y-4">
                {/* Welcome Section */}
                <div className="space-y-6">
                  <div className="flex flex-col gap-2 py-3 sm:py-4">
                    <h2 className="font-medium text-foreground text-xl capitalize sm:text-2xl md:text-3xl">
                      Welcome back, Achraf 👋
                    </h2>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="max-w-xl text-foreground/60 text-sm sm:text-base md:text-lg">
                        Here&apos;s what&apos;s happening with your portfolio today. You have 3
                        tasks due and 2 projects in progress.
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <Button variant="outline" size="sm" className="h-8">
                          <Calendar className="mr-2 size-4" />
                          <span>Schedule</span>
                        </Button>
                        <Button
                          size="sm"
                          className="-foreground/50 inset-shadow-sm inset-shadow-white h-8 bg-[#FB4623] font-medium text-white shadow-[#FB4623]/30 hover:bg-[#FB4623]/90">
                          <Plus className="mr-2 size-4" />
                          <span>New Project</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
                  {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <Card
                        key={stat.label}
                        className="relative overflow-hidden rounded-xl bg-card text-card-foreground">
                        <CardContent className="p-4 sm:p-6">
                          <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-between">
                              <Icon className="size-5" />
                              <div className="mt-1 flex items-center">
                                <span
                                  className={cn(
                                    "font-medium",
                                    stat.trend === "up"
                                      ? "text-[#16a34a]"
                                      : "text-muted-foreground",
                                  )}>
                                  {stat.change !== "0" && "↗"} {stat.change}
                                </span>
                              </div>
                            </div>
                            <p className="text-base text-muted-foreground">{stat.label}</p>
                            <p className="font-medium text-2xl text-foreground">{stat.value}</p>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </main>
      </SidebarProvider>
    </div>
  );
}
