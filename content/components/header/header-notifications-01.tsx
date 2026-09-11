/**
 * @title "Interactive Notification Center"
 * @description "Header notification trigger with unread badge count, categorized alerts, timestamps, and mark-as-read actions."
 */
"use client";

import * as React from "react";
import { Bell, CheckCheck, CircleAlert, Info, MessageSquare, Sparkles, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: "message" | "alert" | "update" | "system";
  unread: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "New Client Inquiry",
    description: "Sarah Jenkins submitted a prospective project inquiry via contact form.",
    timestamp: "10m ago",
    type: "message",
    unread: true,
  },
  {
    id: "notif-2",
    title: "High API Concurrency",
    description: "Prospect enrichment webhook queue spiked above 85% normal capacity.",
    timestamp: "1h ago",
    type: "alert",
    unread: true,
  },
  {
    id: "notif-3",
    title: "Next.js 16.2 Release",
    description: "New compiler performance enhancements and Turbopack patches ready to update.",
    timestamp: "3h ago",
    type: "update",
    unread: false,
  },
  {
    id: "notif-4",
    title: "Automated Backup Completed",
    description: "PostgreSQL daily snapshot was archived successfully to Cloudflare R2.",
    timestamp: "1d ago",
    type: "system",
    unread: false,
  },
];

export default function HeaderNotifications01() {
  const [open, setOpen] = React.useState(false);
  const [filter, setFilter] = React.useState<"all" | "unread">("all");
  const [notifications, setNotifications] =
    React.useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n)));
  };

  const displayedNotifications = notifications.filter((n) =>
    filter === "unread" ? n.unread : true,
  );

  const getIcon = (type: NotificationItem["type"]) => {
    switch (type) {
      case "message":
        return <MessageSquare className="size-4 text-[#0055FF]" />;
      case "alert":
        return <CircleAlert className="size-4 text-amber-500" />;
      case "update":
        return <Sparkles className="size-4 text-emerald-500" />;
      case "system":
        return <Info className="size-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="flex w-full items-center justify-center p-8">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="relative size-10 rounded-full border-border bg-card shadow-xs transition-colors hover:bg-muted"
            aria-label="Open notifications">
            <Bell className="size-4 text-foreground" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-[#0055FF] font-bold text-[10px] text-white ring-2 ring-background">
                {unreadCount}
              </span>
            )}
          </Button>
        </PopoverTrigger>

        <PopoverContent
          className="w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-border bg-card p-0 shadow-xl sm:w-96"
          align="end"
          sideOffset={8}>
          {/* Header */}
          <div className="flex items-center justify-between border-border/60 border-b p-4 pb-3">
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-foreground text-sm">Notifications</h3>
              {unreadCount > 0 && (
                <Badge
                  variant="secondary"
                  className="rounded-full bg-[#0055FF]/15 px-2 py-0.2 font-mono text-[#0055FF] text-[11px] dark:bg-[#0055FF]/25">
                  {unreadCount} new
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={markAllAsRead}
                  className="h-7 gap-1 px-2 text-muted-foreground text-xs hover:text-foreground"
                  title="Mark all as read">
                  <CheckCheck className="size-3.5" />
                  <span className="hidden sm:inline">Mark read</span>
                </Button>
              )}
              {notifications.length > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={clearAll}
                  className="size-7 text-muted-foreground hover:text-destructive"
                  title="Clear all">
                  <Trash2 className="size-3.5" />
                </Button>
              )}
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 px-4 pt-3">
            <Button
              type="button"
              variant={filter === "all" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setFilter("all")}
              className="h-7 rounded-full px-3 text-xs">
              All ({notifications.length})
            </Button>
            <Button
              type="button"
              variant={filter === "unread" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setFilter("unread")}
              className="h-7 rounded-full px-3 text-xs">
              Unread ({unreadCount})
            </Button>
          </div>

          {/* Notifications List */}
          <div className="max-h-72 overflow-y-auto p-2">
            {displayedNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
                <Bell className="mb-2 size-6 opacity-40" />
                <p className="font-medium text-xs">No notifications to display</p>
                <p className="text-[11px] text-muted-foreground/70">
                  {filter === "unread"
                    ? "All caught up with updates."
                    : "You'll see recent activity here."}
                </p>
              </div>
            ) : (
              displayedNotifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => toggleRead(notif.id)}
                  className={cn(
                    "group relative flex cursor-pointer items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-muted/60",
                    notif.unread && "bg-muted/30",
                  )}>
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-card shadow-2xs">
                    {getIcon(notif.type)}
                  </div>

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-1">
                      <h4
                        className={cn(
                          "truncate text-xs",
                          notif.unread ? "font-medium text-foreground" : "text-foreground/80",
                        )}>
                        {notif.title}
                      </h4>
                      <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                        {notif.timestamp}
                      </span>
                    </div>

                    <p className="line-clamp-2 text-muted-foreground text-xs leading-relaxed">
                      {notif.description}
                    </p>
                  </div>

                  {notif.unread && (
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#0055FF]" />
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="border-border/60 border-t p-2.5 text-center">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setOpen(false)}
              className="h-7 w-full font-medium text-muted-foreground text-xs hover:text-foreground">
              Close notifications
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
