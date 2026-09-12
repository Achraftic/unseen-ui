/**
 * @title "Administrative Dashboard Layout"
 * @description "Complete responsive dashboard layout featuring a collapsible navigation sidebar, top control bar, interactive stat metrics, project progression trackers, and analytics overview."
 */
"use client";

import * as React from "react";
import {
  AlertCircle,
  BarChart3,
  Bell,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Edit3,
  ExternalLink,
  FileText,
  Home,
  Layers,
  LogOut,
  MessageSquare,
  Plus,
  Search,
  Settings,
  User,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

// Demo Data matching portfolio-v2
const stats = [
  { label: "Active Projects", value: 12, icon: Code2, change: "+2", trend: "up" },
  { label: "Articles & Guides", value: 8, icon: FileText, change: "+1", trend: "up" },
  { label: "Client Inquiries", value: 23, icon: MessageSquare, change: "+5", trend: "up" },
  { label: "Skill Stack", value: 15, icon: Layers, change: "0", trend: "neutral" },
];

const recentProjects = [
  {
    name: "Personal Portfolio v2",
    status: "completed",
    progress: 100,
    lastUpdated: "2 hours ago",
  },
  {
    name: "E-commerce Cloud Console",
    status: "in-progress",
    progress: 75,
    lastUpdated: "1 day ago",
  },
  {
    name: "AI Knowledge Platform",
    status: "in-progress",
    progress: 45,
    lastUpdated: "3 days ago",
  },
  {
    name: "Mobile App Wireframes",
    status: "planning",
    progress: 10,
    lastUpdated: "1 week ago",
  },
];

const notifications = [
  {
    type: "success",
    message: "Production deployment finished with 0 errors",
    time: "5 min ago",
  },
  {
    type: "info",
    message: 'New review posted on "Next.js Best Practices"',
    time: "1 hour ago",
  },
  {
    type: "warning",
    message: "Production SSL certificate renews in 7 days",
    time: "2 hours ago",
  },
];

const upcomingTasks = [
  { task: "Review pull request #42 & merge", priority: "high", due: "Today" },
  { task: "Update portfolio visual mockups", priority: "medium", due: "Tomorrow" },
  { task: "Author architectural tech brief", priority: "low", due: "This week" },
];

function LinearProgress({ value = 0, className }: { value?: number; className?: string }) {
  const percentage = Math.min(Math.max(value, 0), 100);
  return (
    <div
      role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("relative h-2 w-full overflow-hidden rounded-full bg-muted", className)}>
      <div
        className="h-full rounded-full bg-[#FB4623] transition-all duration-300"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

export default function SidebarDashboard01() {
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("Home");
  const [searchQuery, setSearchQuery] = React.useState("");

  const navItems = [
    { title: "Home", icon: Home },
    { title: "Projects", icon: Briefcase, badge: "12" },
    { title: "Skill Stack", icon: Layers },
    { title: "Inquiries", icon: MessageSquare, badge: "5" },
    { title: "Analytics", icon: BarChart3 },
    { title: "Settings", icon: Settings },
  ];

  return (
    <div className="relative flex min-h-[780px] w-full max-w-7xl flex-col overflow-hidden rounded-3xl border border-border/70 bg-card lg:flex-row">
      {/* Sidebar Navigation */}
      <aside
        className={cn(
          "flex flex-col border-border/60 border-b bg-muted/30 transition-all duration-300 lg:border-r lg:border-b-0",
          isCollapsed ? "lg:w-20" : "lg:w-64",
        )}>
        {/* Sidebar Brand Header */}
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#FB4623] text-white">
              <svg
                viewBox="0 0 103.45 85.18"
                className="size-5 text-white"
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
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="font-medium text-foreground text-sm">Admin Portal</span>
                <span className="text-[11px] text-muted-foreground">Portfolio Engine</span>
              </div>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden size-8 text-muted-foreground hover:text-foreground lg:flex"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}>
            {isCollapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
          </Button>
        </div>

        {/* Search Bar */}
        {!isCollapsed && (
          <div className="px-3 pb-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search console..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 rounded-xl border-border/60 bg-background/70 pl-8 text-xs focus-visible:ring-1 focus-visible:ring-[#FB4623]"
              />
            </div>
          </div>
        )}

        {/* Navigation Menu */}
        <nav className="flex-1 space-y-1 p-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.title;
            return (
              <Button
                key={item.title}
                variant={isActive ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setActiveTab(item.title)}
                className={cn(
                  "w-full justify-start gap-3 rounded-xl px-3 py-2 font-medium text-xs transition-colors",
                  isActive
                    ? "bg-secondary font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                  isCollapsed && "justify-center px-0",
                )}>
                <Icon
                  className={cn(
                    "size-4 shrink-0",
                    isActive ? "text-[#FB4623]" : "text-muted-foreground",
                  )}
                />
                {!isCollapsed && <span className="flex-1 text-left">{item.title}</span>}
                {!isCollapsed && item.badge && (
                  <Badge
                    variant="outline"
                    className="ml-auto h-4 border-border/80 px-1.5 font-normal text-[10px]">
                    {item.badge}
                  </Badge>
                )}
              </Button>
            );
          })}
        </nav>

        {/* User Profile Footer */}
        <div className="border-border/60 border-t p-3">
          <div
            className={cn(
              "flex items-center gap-3 rounded-2xl border border-border/40 bg-card/60 p-2",
              isCollapsed && "justify-center p-1.5",
            )}>
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground font-medium text-background text-xs">
              AT
            </div>
            {!isCollapsed && (
              <div className="flex flex-1 flex-col overflow-hidden">
                <span className="truncate font-medium text-foreground text-xs">Achraf T.</span>
                <span className="truncate text-[10px] text-muted-foreground">
                  achraf@example.com
                </span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Panel Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Control Bar Header */}
        <header className="flex h-16 items-center justify-between border-border/60 border-b bg-muted/20 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-medium text-muted-foreground text-xs">Console</span>
            <span className="text-muted-foreground text-xs">/</span>
            <span className="font-medium text-foreground text-xs">{activeTab}</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              size="sm"
              className="h-8 gap-1.5 rounded-lg border border-[#FB4623] bg-[#FB4623] px-3.5 font-medium text-white text-xs hover:bg-[#E53E1F] active:translate-y-px">
              <Plus className="size-3.5" />
              <span>New Project</span>
            </Button>

            <Button
              size="icon"
              variant="outline"
              className="relative size-8 rounded-lg border-border/70 bg-background text-foreground">
              <Bell className="size-4" />
              <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-[#FB4623]" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 rounded-full border border-border/60 bg-background text-foreground">
                  <User className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile Settings</DropdownMenuItem>
                <DropdownMenuItem>API Keys</DropdownMenuItem>
                <DropdownMenuItem>Security</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">
                  <LogOut className="mr-2 size-4" />
                  Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Dashboard Body Canvas */}
        <main className="flex-1 space-y-6 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {/* Welcome Banner */}
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-border/60 bg-background/80 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="space-y-1">
              <h2 className="font-medium text-foreground text-xl tracking-tight sm:text-2xl">
                Welcome back, Achraf 👋
              </h2>
              <p className="max-w-xl text-muted-foreground text-xs sm:text-sm">
                Here is what is happening with your projects today. You have 3 tasks due and 2
                active builds in progress.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-8 gap-1.5 rounded-lg border-border/70 text-xs">
                <Calendar className="size-3.5 text-muted-foreground" />
                Schedule
              </Button>
              <Button
                size="sm"
                className="h-8 gap-1.5 rounded-lg border border-[#FB4623] bg-[#FB4623] px-3.5 font-medium text-white text-xs hover:bg-[#E53E1F] active:translate-y-px">
                <Plus className="size-3.5" />
                Quick Deploy
              </Button>
            </div>
          </div>

          {/* Metric Stats Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={stat.label}
                  className="rounded-2xl border border-border/60 bg-card p-4 transition-colors hover:border-[#FB4623]/30">
                  <CardContent className="p-0">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="font-medium text-muted-foreground text-xs">{stat.label}</p>
                        <p className="font-medium text-2xl text-foreground tracking-tight">
                          {stat.value}
                        </p>
                        <div className="flex items-center gap-1">
                          <span
                            className={cn(
                              "font-medium text-xs",
                              stat.trend === "up" ? "text-emerald-600" : "text-muted-foreground",
                            )}>
                            {stat.trend === "up" && "↗"} {stat.change}
                          </span>
                          <span className="text-[11px] text-muted-foreground">this month</span>
                        </div>
                      </div>
                      <div className="flex size-11 items-center justify-center rounded-2xl bg-[#FB4623]/10 text-[#FB4623]">
                        <Icon className="size-5" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Mid Section: Projects & Right Notifications */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Recent Projects Table Card */}
            <Card className="rounded-3xl border border-border/60 bg-card p-5 lg:col-span-2">
              <CardHeader className="p-0 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 font-medium text-base">
                      <Code2 className="size-4.5 text-[#FB4623]" />
                      Recent Projects
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Track your engineering builds and active repository status
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="font-normal text-xs">
                    4 Repositories
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 p-0 pt-2">
                {recentProjects.map((project) => (
                  <div
                    key={project.name}
                    className="flex flex-col gap-3 rounded-2xl border border-border/50 bg-muted/20 p-3.5 transition-colors hover:bg-muted/40 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-foreground text-sm">{project.name}</h4>
                        <Badge
                          variant={
                            project.status === "completed"
                              ? "default"
                              : project.status === "in-progress"
                                ? "secondary"
                                : "outline"
                          }
                          className="text-[10px] capitalize">
                          {project.status}
                        </Badge>
                      </div>
                      <div className="space-y-1.5">
                        <LinearProgress value={project.progress} />
                        <p className="text-[11px] text-muted-foreground">
                          {project.progress}% complete • Updated {project.lastUpdated}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 self-end sm:self-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-muted-foreground hover:text-foreground">
                        <ExternalLink className="size-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-muted-foreground hover:text-foreground">
                        <Edit3 className="size-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Right Notifications & Tasks */}
            <div className="space-y-6">
              {/* Notifications Card */}
              <Card className="rounded-3xl border border-border/60 bg-muted/20 p-5">
                <CardHeader className="p-0 pb-3">
                  <CardTitle className="flex items-center gap-2 font-medium text-sm">
                    <Bell className="size-4 text-[#FB4623]" />
                    Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 p-0">
                  {notifications.map((n, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl border border-border/40 bg-card p-3">
                      <div className="mt-0.5 shrink-0">
                        {n.type === "success" && (
                          <CheckCircle2 className="size-3.5 text-emerald-600" />
                        )}
                        {n.type === "info" && <Bell className="size-3.5 text-sky-600" />}
                        {n.type === "warning" && (
                          <AlertCircle className="size-3.5 text-amber-500" />
                        )}
                      </div>
                      <div className="flex-1 space-y-0.5">
                        <p className="font-normal text-foreground text-xs leading-relaxed">
                          {n.message}
                        </p>
                        <p className="text-[10px] text-muted-foreground">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Upcoming Tasks Card */}
              <Card className="rounded-3xl border border-border/60 bg-card p-5">
                <CardHeader className="p-0 pb-3">
                  <CardTitle className="flex items-center gap-2 font-medium text-sm">
                    <Clock className="size-4 text-muted-foreground" />
                    Upcoming Tasks
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 p-0">
                  {upcomingTasks.map((t, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-xl border border-border/40 bg-muted/30 p-2.5">
                      <div className="space-y-0.5">
                        <p className="font-medium text-foreground text-xs">{t.task}</p>
                        <p className="text-[10px] text-muted-foreground">Due: {t.due}</p>
                      </div>
                      <Badge
                        variant={
                          t.priority === "high"
                            ? "destructive"
                            : t.priority === "medium"
                              ? "secondary"
                              : "outline"
                        }
                        className="text-[10px] uppercase">
                        {t.priority}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Bottom Analytics & Activity Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Performance Overview Card */}
            <Card className="rounded-3xl border border-border/60 bg-card p-5">
              <CardHeader className="p-0 pb-4">
                <CardTitle className="flex items-center gap-2 font-medium text-base">
                  <BarChart3 className="size-4.5 text-[#FB4623]" />
                  Performance Overview
                </CardTitle>
                <CardDescription className="text-xs">
                  Your portfolio metrics and user engagement this month
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-0">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">Page Views</span>
                    <span className="text-muted-foreground">2,847 (75%)</span>
                  </div>
                  <LinearProgress value={75} />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">Unique Visitors</span>
                    <span className="text-muted-foreground">1,234 (60%)</span>
                  </div>
                  <LinearProgress value={60} />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">Bounce Rate</span>
                    <span className="text-muted-foreground">23%</span>
                  </div>
                  <LinearProgress value={23} />
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity Card */}
            <Card className="rounded-3xl border border-border/60 bg-card p-5">
              <CardHeader className="p-0 pb-4">
                <CardTitle className="font-medium text-base">Recent Activity</CardTitle>
                <CardDescription className="text-xs">
                  Real-time activity logs across your deployments and accounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3.5 p-0">
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 size-2 shrink-0 rounded-full bg-emerald-500" />
                  <div>
                    <p className="font-medium text-foreground text-xs">
                      Updated project Personal Portfolio v2
                    </p>
                    <p className="text-[10px] text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 size-2 shrink-0 rounded-full bg-sky-500" />
                  <div>
                    <p className="font-medium text-foreground text-xs">
                      Published blog post "Improving Web Performance"
                    </p>
                    <p className="text-[10px] text-muted-foreground">1 day ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 size-2 shrink-0 rounded-full bg-amber-500" />
                  <div>
                    <p className="font-medium text-foreground text-xs">
                      Received new inquiry from client recruiter
                    </p>
                    <p className="text-[10px] text-muted-foreground">2 days ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 size-2 shrink-0 rounded-full bg-purple-500" />
                  <div>
                    <p className="font-medium text-foreground text-xs">
                      Initiated project architecture for E-commerce Cloud Console
                    </p>
                    <p className="text-[10px] text-muted-foreground">1 week ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
