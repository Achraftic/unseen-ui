/**
 * @title "Full CRM Data Table"
 * @description "Production-ready CRM datagrid powered by TanStack Table featuring search, status & priority filtering, multi-column sorting, row selection with bulk actions, column visibility, and pagination."
 * @new
 */
"use client";

import { flexRender, type RowSelectionState, type SortingState } from "@tanstack/react-table";
import {
  type LegacyColumnDef as ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useLegacyTable,
} from "@tanstack/react-table/legacy";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
  Ellipsis,
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Trash2,
  X,
} from "lucide-react";
import * as React from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export type DealStage = "Lead" | "Qualified" | "Proposal" | "Negotiation" | "Won" | "Lost";

export type Priority = "High" | "Medium" | "Low";

export interface CrmDeal {
  id: string;
  leadName: string;
  email: string;
  company: string;
  industry: string;
  stage: DealStage;
  value: number;
  priority: Priority;
  owner: {
    name: string;
    initials: string;
  };
  lastContact: string;
}

const INITIAL_DEALS: CrmDeal[] = [
  {
    id: "CRM-1001",
    leadName: "Sarah Jenkins",
    email: "sarah@acme.dev",
    company: "Acme Corp",
    industry: "Fintech",
    stage: "Won",
    value: 94000,
    priority: "High",
    owner: { name: "Marcus Vance", initials: "MV" },
    lastContact: "Oct 19, 2026",
  },
  {
    id: "CRM-1002",
    leadName: "David Kovar",
    email: "d.kovar@linearscale.io",
    company: "Linear Scale",
    industry: "DevTools",
    stage: "Negotiation",
    value: 68000,
    priority: "High",
    owner: { name: "Elena Rostova", initials: "ER" },
    lastContact: "Oct 18, 2026",
  },
  {
    id: "CRM-1003",
    leadName: "Aria Montgomery",
    email: "aria@vertexai.co",
    company: "Vertex Labs",
    industry: "AI & ML",
    stage: "Proposal",
    value: 125000,
    priority: "High",
    owner: { name: "Alex Rivera", initials: "AR" },
    lastContact: "Oct 16, 2026",
  },
  {
    id: "CRM-1004",
    leadName: "Lucas Sterling",
    email: "l.sterling@hypercloud.net",
    company: "Hyper Cloud",
    industry: "Infrastructure",
    stage: "Qualified",
    value: 42000,
    priority: "Medium",
    owner: { name: "Marcus Vance", initials: "MV" },
    lastContact: "Oct 15, 2026",
  },
  {
    id: "CRM-1005",
    leadName: "Amara Okafor",
    email: "amara@novafinance.com",
    company: "Nova Finance",
    industry: "Fintech",
    stage: "Negotiation",
    value: 88000,
    priority: "High",
    owner: { name: "Sarah Chen", initials: "SC" },
    lastContact: "Oct 14, 2026",
  },
  {
    id: "CRM-1006",
    leadName: "Felix Lindqvist",
    email: "felix@nordicpay.se",
    company: "Nordic Pay",
    industry: "Payments",
    stage: "Won",
    value: 110000,
    priority: "Medium",
    owner: { name: "Alex Rivera", initials: "AR" },
    lastContact: "Oct 12, 2026",
  },
  {
    id: "CRM-1007",
    leadName: "Chloe Bennett",
    email: "c.bennett@synthetix.app",
    company: "Synthetix Labs",
    industry: "Security",
    stage: "Lead",
    value: 24000,
    priority: "Low",
    owner: { name: "Elena Rostova", initials: "ER" },
    lastContact: "Oct 11, 2026",
  },
  {
    id: "CRM-1008",
    leadName: "Mateo Rossi",
    email: "rossi@alturasoftware.io",
    company: "Altura Software",
    industry: "SaaS",
    stage: "Proposal",
    value: 54000,
    priority: "Medium",
    owner: { name: "Sarah Chen", initials: "SC" },
    lastContact: "Oct 09, 2026",
  },
  {
    id: "CRM-1009",
    leadName: "Hannah Schmidt",
    email: "hannah@vectorflow.de",
    company: "Vector Flow",
    industry: "Data Platform",
    stage: "Qualified",
    value: 61000,
    priority: "Medium",
    owner: { name: "Marcus Vance", initials: "MV" },
    lastContact: "Oct 07, 2026",
  },
  {
    id: "CRM-1010",
    leadName: "Zackary Thorne",
    email: "zack@apexrobotics.tech",
    company: "Apex Robotics",
    industry: "Hardware & AI",
    stage: "Won",
    value: 148000,
    priority: "High",
    owner: { name: "Alex Rivera", initials: "AR" },
    lastContact: "Oct 05, 2026",
  },
  {
    id: "CRM-1011",
    leadName: "Maya Patel",
    email: "mpatel@zenithcloud.org",
    company: "Zenith Cloud",
    industry: "Cloud Ops",
    stage: "Lost",
    value: 31000,
    priority: "Low",
    owner: { name: "Elena Rostova", initials: "ER" },
    lastContact: "Oct 03, 2026",
  },
  {
    id: "CRM-1012",
    leadName: "Julian Mercer",
    email: "mercer@omnicommerce.com",
    company: "Omni Commerce",
    industry: "E-Commerce",
    stage: "Qualified",
    value: 47500,
    priority: "Medium",
    owner: { name: "Sarah Chen", initials: "SC" },
    lastContact: "Oct 01, 2026",
  },
];

const STAGE_CONFIG: Record<DealStage, { label: string; dotClass: string; badgeClass: string }> = {
  Won: {
    label: "Won",
    dotClass: "bg-emerald-500",
    badgeClass:
      "border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 inset-shadow-xs inset-shadow-emerald-500/20 dark:border-emerald-500/30 dark:text-emerald-400 dark:inset-shadow-emerald-400/25",
  },
  Negotiation: {
    label: "Negotiation",
    dotClass: "bg-purple-500",
    badgeClass:
      "border border-purple-500/20 bg-purple-500/10 text-purple-600 inset-shadow-xs inset-shadow-purple-500/20 dark:border-purple-500/30 dark:text-purple-400 dark:inset-shadow-purple-400/25",
  },
  Proposal: {
    label: "Proposal",
    dotClass: "bg-blue-500",
    badgeClass:
      "border border-blue-500/20 bg-blue-500/10 text-blue-600 inset-shadow-xs inset-shadow-blue-500/20 dark:border-blue-500/30 dark:text-blue-400 dark:inset-shadow-blue-400/25",
  },
  Qualified: {
    label: "Qualified",
    dotClass: "bg-sky-500",
    badgeClass:
      "border border-sky-500/20 bg-sky-500/10 text-sky-600 inset-shadow-xs inset-shadow-sky-500/20 dark:border-sky-500/30 dark:text-sky-400 dark:inset-shadow-sky-400/25",
  },
  Lead: {
    label: "Lead",
    dotClass: "bg-amber-500",
    badgeClass:
      "border border-amber-500/20 bg-amber-500/10 text-amber-600 inset-shadow-xs inset-shadow-amber-500/20 dark:border-amber-500/30 dark:text-amber-400 dark:inset-shadow-amber-400/25",
  },
  Lost: {
    label: "Lost",
    dotClass: "bg-muted-foreground/60",
    badgeClass:
      "border border-border/40 bg-muted text-muted-foreground inset-shadow-xs inset-shadow-foreground/10",
  },
};

const PRIORITY_CONFIG: Record<Priority, { label: string; badgeClass: string }> = {
  High: {
    label: "High",
    badgeClass:
      "border border-destructive/20 bg-destructive/10 text-destructive inset-shadow-xs inset-shadow-destructive/20 dark:border-destructive/30",
  },
  Medium: {
    label: "Medium",
    badgeClass:
      "border border-amber-500/20 bg-amber-500/10 text-amber-600 inset-shadow-xs inset-shadow-amber-500/20 dark:border-amber-500/30 dark:text-amber-400",
  },
  Low: {
    label: "Low",
    badgeClass:
      "border border-border/40 bg-muted text-muted-foreground inset-shadow-xs inset-shadow-foreground/10",
  },
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function TableCrm() {
  const [data, setData] = React.useState<CrmDeal[]>(INITIAL_DEALS);
  const [sorting, setSorting] = React.useState<SortingState>([{ id: "value", desc: true }]);
  const [globalFilter, setGlobalFilter] = React.useState<string>("");
  const [stageFilter, setStageFilter] = React.useState<string>("All");
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [columnVisibility, setColumnVisibility] = React.useState<Record<string, boolean>>({});

  // Handlers for record updates
  const handleStageChange = React.useCallback((dealId: string, newStage: DealStage) => {
    setData((prev) =>
      prev.map((deal) => (deal.id === dealId ? { ...deal, stage: newStage } : deal)),
    );
  }, []);

  const handleDeleteDeal = React.useCallback((dealId: string) => {
    setData((prev) => prev.filter((deal) => deal.id !== dealId));
    setRowSelection((prev) => {
      const next = { ...prev };
      delete next[dealId];
      return next;
    });
  }, []);

  const handleBulkStageChange = React.useCallback(
    (newStage: DealStage) => {
      const selectedIds = Object.keys(rowSelection).filter((id) => rowSelection[id]);
      if (selectedIds.length === 0) return;

      setData((prev) =>
        prev.map((deal) => (selectedIds.includes(deal.id) ? { ...deal, stage: newStage } : deal)),
      );
      setRowSelection({});
    },
    [rowSelection],
  );

  const handleBulkDelete = React.useCallback(() => {
    const selectedIds = Object.keys(rowSelection).filter((id) => rowSelection[id]);
    if (selectedIds.length === 0) return;

    setData((prev) => prev.filter((deal) => !selectedIds.includes(deal.id)));
    setRowSelection({});
  }, [rowSelection]);

  const handleExportCsv = React.useCallback(() => {
    const headers = [
      "ID",
      "Lead Name",
      "Email",
      "Company",
      "Industry",
      "Stage",
      "Value",
      "Priority",
      "Owner",
      "Last Contact",
    ];

    const rows = data.map((d) => [
      d.id,
      `"${d.leadName}"`,
      `"${d.email}"`,
      `"${d.company}"`,
      `"${d.industry}"`,
      d.stage,
      d.value,
      d.priority,
      `"${d.owner.name}"`,
      `"${d.lastContact}"`,
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `crm-deals-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [data]);

  const columns = React.useMemo<ColumnDef<CrmDeal>[]>(() => {
    return [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all rows"
            className="shadow-none"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label={`Select row for ${row.original.leadName}`}
            className="shadow-none"
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "leadName",
        header: ({ column }) => {
          const isSorted = column.getIsSorted();
          return (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => column.toggleSorting(isSorted === "asc")}
              className="text-muted-foreground hover:text-foreground -ml-3 h-8 text-xs font-medium"
              aria-sort={
                isSorted === "asc" ? "ascending" : isSorted === "desc" ? "descending" : "none"
              }>
              Customer
              {isSorted === "asc" ? (
                <ArrowUp className="ml-1.5 size-3.5" aria-hidden="true" />
              ) : isSorted === "desc" ? (
                <ArrowDown className="ml-1.5 size-3.5" aria-hidden="true" />
              ) : (
                <ArrowUpDown className="ml-1.5 size-3.5 opacity-50" aria-hidden="true" />
              )}
            </Button>
          );
        },
        cell: ({ row }) => {
          const deal = row.original;
          return (
            <div className="flex items-center gap-3">
              <Avatar className="border-border bg-muted text-foreground size-8 rounded-full border text-xs font-medium shadow-none">
                <AvatarFallback className="bg-muted text-foreground rounded-full text-[11px] font-medium">
                  {deal.leadName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-foreground text-sm font-medium">{deal.leadName}</span>
                <span className="text-muted-foreground text-xs">{deal.email}</span>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "company",
        header: ({ column }) => {
          const isSorted = column.getIsSorted();
          return (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => column.toggleSorting(isSorted === "asc")}
              className="text-muted-foreground hover:text-foreground -ml-3 h-8 text-xs font-medium"
              aria-sort={
                isSorted === "asc" ? "ascending" : isSorted === "desc" ? "descending" : "none"
              }>
              Company
              {isSorted === "asc" ? (
                <ArrowUp className="ml-1.5 size-3.5" aria-hidden="true" />
              ) : isSorted === "desc" ? (
                <ArrowDown className="ml-1.5 size-3.5" aria-hidden="true" />
              ) : (
                <ArrowUpDown className="ml-1.5 size-3.5 opacity-50" aria-hidden="true" />
              )}
            </Button>
          );
        },
        cell: ({ row }) => (
          <div className="flex flex-col">
            <span className="text-foreground text-sm font-medium">{row.original.company}</span>
            <span className="inset-shadow-foreground/10 border-border/40 bg-muted/60 text-muted-foreground mt-1 w-fit rounded-md border px-2 py-0.5 text-[10px] font-normal inset-shadow-xs">
              {row.original.industry}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "stage",
        header: "Stage",
        cell: ({ row }) => {
          const stage = row.original.stage;
          const config = STAGE_CONFIG[stage];
          return (
            <Badge
              variant="secondary"
              className={cn(
                "h-6 gap-1.5 rounded-full px-2.5 text-[11px] font-medium",
                config.badgeClass,
              )}>
              <span className={cn("size-1.5 rounded-full", config.dotClass)} aria-hidden="true" />
              {config.label}
            </Badge>
          );
        },
      },
      {
        accessorKey: "value",
        header: ({ column }) => {
          const isSorted = column.getIsSorted();
          return (
            <div className="flex justify-end">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => column.toggleSorting(isSorted === "asc")}
                className="text-muted-foreground hover:text-foreground -mr-3 h-8 text-xs font-medium"
                aria-sort={
                  isSorted === "asc" ? "ascending" : isSorted === "desc" ? "descending" : "none"
                }>
                Deal Value
                {isSorted === "asc" ? (
                  <ArrowUp className="ml-1.5 size-3.5" aria-hidden="true" />
                ) : isSorted === "desc" ? (
                  <ArrowDown className="ml-1.5 size-3.5" aria-hidden="true" />
                ) : (
                  <ArrowUpDown className="ml-1.5 size-3.5 opacity-50" aria-hidden="true" />
                )}
              </Button>
            </div>
          );
        },
        cell: ({ row }) => (
          <div className="text-foreground text-right text-sm font-medium tabular-nums">
            {formatCurrency(row.original.value)}
          </div>
        ),
      },
      {
        accessorKey: "priority",
        header: "Priority",
        cell: ({ row }) => {
          const priority = row.original.priority;
          const config = PRIORITY_CONFIG[priority];
          return (
            <Badge
              variant="secondary"
              className={cn("h-5 rounded-md px-2 text-[10px] font-medium", config.badgeClass)}>
              {config.label}
            </Badge>
          );
        },
      },
      {
        accessorKey: "owner",
        header: "Assigned To",
        cell: ({ row }) => {
          const owner = row.original.owner;
          return (
            <div className="flex items-center gap-2">
              <div className="bg-muted text-foreground flex size-6 items-center justify-center rounded-full text-[10px] font-medium">
                {owner.initials}
              </div>
              <span className="text-foreground text-xs">{owner.name}</span>
            </div>
          );
        },
      },
      {
        accessorKey: "lastContact",
        header: "Last Activity",
        cell: ({ row }) => (
          <span className="text-muted-foreground text-xs tabular-nums">
            {row.original.lastContact}
          </span>
        ),
      },
      {
        id: "actions",
        header: () => <span className="sr-only">Actions</span>,
        cell: ({ row }) => {
          const deal = row.original;
          return (
            <div className="flex justify-end">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    className="text-muted-foreground hover:bg-muted hover:text-foreground size-7 rounded-lg shadow-none"
                    aria-label={`Actions for ${deal.leadName}`}>
                    <Ellipsis className="size-4" aria-hidden="true" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44 rounded-xl p-1.5 shadow-none">
                  <DropdownMenuLabel className="text-muted-foreground px-2 py-1 text-[11px] font-medium tracking-wider uppercase">
                    Deal Actions
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onClick={() => navigator.clipboard.writeText(deal.email)}
                    className="cursor-pointer text-xs">
                    Copy Email
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleStageChange(deal.id, "Won")}
                    className="cursor-pointer text-xs">
                    Mark as Won
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleStageChange(deal.id, "Negotiation")}
                    className="cursor-pointer text-xs">
                    Move to Negotiation
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => handleDeleteDeal(deal.id)}
                    className="text-destructive focus:text-destructive cursor-pointer text-xs">
                    Delete Deal
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        },
        enableSorting: false,
        enableHiding: false,
      },
    ];
  }, [handleStageChange, handleDeleteDeal]);

  // Filtered dataset for global and stage filtering
  const filteredData = React.useMemo(() => {
    return data.filter((item) => {
      const matchesStage = stageFilter === "All" || item.stage === stageFilter;
      if (!matchesStage) return false;

      if (!globalFilter.trim()) return true;
      const query = globalFilter.toLowerCase();
      return (
        item.leadName.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.company.toLowerCase().includes(query) ||
        item.industry.toLowerCase().includes(query) ||
        item.owner.name.toLowerCase().includes(query)
      );
    });
  }, [data, stageFilter, globalFilter]);

  const table = useLegacyTable({
    data: filteredData,
    columns,
    getRowId: (row) => row.id,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
    },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const selectedCount = Object.keys(rowSelection).filter((id) => rowSelection[id]).length;

  const resetAllFilters = React.useCallback(() => {
    setGlobalFilter("");
    setStageFilter("All");
  }, []);

  return (
    <div className="bg-card text-card-foreground w-full space-y-4 rounded-2xl p-4 shadow-none sm:rounded-3xl sm:p-6 md:p-8">
      {/* Table Header Section */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h2 className="text-foreground text-lg font-medium tracking-tight sm:text-xl">
            Pipeline Deals &amp; Accounts
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm">
            Track deal stages, customer relationships, ARR metrics, and sales reps.
          </p>
        </div>

        {/* Global Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Quick Stage Filter Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground h-9 gap-1.5 rounded-xl px-3 text-xs font-normal shadow-none">
                <Filter className="size-3.5" aria-hidden="true" />
                <span>
                  Stage: <strong className="text-foreground font-medium">{stageFilter}</strong>
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44 rounded-xl p-1.5 shadow-none">
              <DropdownMenuLabel className="text-muted-foreground px-2 py-1 text-[11px] font-medium tracking-wider uppercase">
                Filter Stage
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {["All", "Lead", "Qualified", "Proposal", "Negotiation", "Won", "Lost"].map(
                (stage) => (
                  <DropdownMenuItem
                    key={stage}
                    onClick={() => setStageFilter(stage)}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-xs">
                    <span>{stage === "All" ? "All Stages" : stage}</span>
                    {stageFilter === stage && <Check className="text-foreground size-3.5" />}
                  </DropdownMenuItem>
                ),
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Column Visibility Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground h-9 gap-1.5 rounded-xl px-3 text-xs font-normal shadow-none">
                <SlidersHorizontal className="size-3.5" aria-hidden="true" />
                <span>Columns</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44 rounded-xl p-1.5 shadow-none">
              <DropdownMenuLabel className="text-muted-foreground px-2 py-1 text-[11px] font-medium tracking-wider uppercase">
                Toggle Columns
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {table
                .getAllColumns()
                .filter((column) => typeof column.accessorFn !== "undefined" && column.getCanHide())
                .map((column) => {
                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="cursor-pointer text-xs capitalize"
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) => column.toggleVisibility(!!value)}>
                      {column.id === "leadName" ? "Customer" : column.id}
                    </DropdownMenuCheckboxItem>
                  );
                })}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Export CSV Button */}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleExportCsv}
            className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground h-9 gap-1.5 rounded-xl px-3 text-xs font-normal shadow-none"
            aria-label="Export table data as CSV">
            <Download className="size-3.5" aria-hidden="true" />
            <span>Export CSV</span>
          </Button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search
            className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2"
            aria-hidden="true"
          />
          <Input
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Search customer, company, owner..."
            className="border-border bg-background focus-visible:ring-ring h-9 w-full rounded-xl pr-8 pl-9 text-xs shadow-none focus-visible:ring-1"
            aria-label="Filter contacts"
          />
          {globalFilter && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => setGlobalFilter("")}
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-1.5 size-6 -translate-y-1/2"
              aria-label="Clear search">
              <X className="size-3.5" aria-hidden="true" />
            </Button>
          )}
        </div>

        {/* Active Filters Summary */}
        {(globalFilter || stageFilter !== "All") && (
          <div className="flex items-center gap-2 text-xs">
            <span className="text-muted-foreground">Filters active:</span>
            {globalFilter && (
              <Badge
                variant="secondary"
                className="inset-shadow-foreground/10 border-border/40 bg-muted text-foreground gap-1 rounded-md border px-2 py-0.5 text-xs font-normal inset-shadow-xs">
                Search: &ldquo;{globalFilter}&rdquo;
                <X
                  className="size-3 cursor-pointer opacity-70 hover:opacity-100"
                  onClick={() => setGlobalFilter("")}
                  aria-label="Remove search filter"
                />
              </Badge>
            )}
            {stageFilter !== "All" && (
              <Badge
                variant="secondary"
                className="inset-shadow-foreground/10 border-border/40 bg-muted text-foreground gap-1 rounded-md border px-2 py-0.5 text-xs font-normal inset-shadow-xs">
                Stage: {stageFilter}
                <X
                  className="size-3 cursor-pointer opacity-70 hover:opacity-100"
                  onClick={() => setStageFilter("All")}
                  aria-label="Remove stage filter"
                />
              </Badge>
            )}
            <Button
              type="button"
              variant="link"
              size="sm"
              onClick={resetAllFilters}
              className="text-muted-foreground hover:text-foreground h-auto p-0 text-xs font-medium">
              Reset all
            </Button>
          </div>
        )}
      </div>

      {/* Bulk Actions Banner */}
      {selectedCount > 0 && (
        <div className="fade-in animate-in bg-muted/60 flex flex-wrap items-center justify-between gap-3 rounded-xl p-2.5 px-4 text-xs duration-200">
          <div className="flex items-center gap-2">
            <span className="text-foreground font-medium">
              {selectedCount} of {data.length} deal(s) selected
            </span>
          </div>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="border-border bg-background hover:bg-muted h-8 gap-1 rounded-lg px-2.5 text-xs font-normal shadow-none">
                  Update Stage
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-36 rounded-xl p-1.5 shadow-none">
                <DropdownMenuLabel className="text-muted-foreground px-2 py-1 text-[11px] font-medium tracking-wider uppercase">
                  Select Stage
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {(
                  ["Lead", "Qualified", "Proposal", "Negotiation", "Won", "Lost"] as DealStage[]
                ).map((stage) => (
                  <DropdownMenuItem
                    key={stage}
                    onClick={() => handleBulkStageChange(stage)}
                    className="cursor-pointer text-xs">
                    {stage}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleBulkDelete}
              className="border-border bg-background text-destructive hover:bg-destructive/10 h-8 gap-1.5 rounded-lg px-2.5 text-xs font-normal shadow-none">
              <Trash2 className="size-3.5" aria-hidden="true" />
              <span>Delete</span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setRowSelection({})}
              className="text-muted-foreground hover:text-foreground h-8 rounded-lg px-2 text-xs font-normal">
              Clear
            </Button>
          </div>
        </div>
      )}

      {/* Main Data Table */}
      <div
        role="region"
        aria-label="CRM Deals and Accounts Datagrid"
        className="border-border/40 focus:ring-ring/40 w-full overflow-x-auto rounded-xl border focus:ring-1 focus:outline-none">
        <Table className="min-w-[840px] text-xs sm:text-sm">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      key={header.id}
                      className="text-muted-foreground h-10 text-xs font-medium">
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="hover:bg-muted/40 data-[state=selected]:bg-muted/60 transition-colors">
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-3">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-44 text-center">
                  <div className="flex flex-col items-center justify-center space-y-2.5">
                    <div className="bg-muted text-muted-foreground flex size-10 items-center justify-center rounded-full">
                      <Filter className="size-5" aria-hidden="true" />
                    </div>
                    <p className="text-foreground text-sm font-medium">No matching deals found</p>
                    <p className="text-muted-foreground text-xs">
                      Try adjusting your keywords, stage filter, or column options.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={resetAllFilters}
                      className="border-border bg-background hover:bg-muted mt-2 h-8 gap-1.5 rounded-xl px-3 text-xs shadow-none">
                      <RotateCcw className="size-3.5" aria-hidden="true" />
                      <span>Reset Filters</span>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col items-center justify-between gap-3 pt-2 text-xs sm:flex-row">
        {/* Left: Row Count & Selection Info */}
        <div className="text-muted-foreground">
          {selectedCount > 0 ? (
            <span>
              <strong className="text-foreground font-medium">{selectedCount}</strong> of{" "}
              {filteredData.length} row(s) selected
            </span>
          ) : (
            <span>
              Showing{" "}
              <strong className="text-foreground font-medium">
                {table.getState().pagination.pageIndex * table.getState().pagination.pageSize +
                  (filteredData.length > 0 ? 1 : 0)}
              </strong>{" "}
              to{" "}
              <strong className="text-foreground font-medium">
                {Math.min(
                  (table.getState().pagination.pageIndex + 1) *
                    table.getState().pagination.pageSize,
                  filteredData.length,
                )}
              </strong>{" "}
              of <strong className="text-foreground font-medium">{filteredData.length}</strong>{" "}
              deals
            </span>
          )}
        </div>

        {/* Right: Rows per page & Navigation Controls */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground">Rows per page</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="border-border bg-background hover:bg-muted h-8 rounded-lg px-2 text-xs shadow-none">
                  {table.getState().pagination.pageSize}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-20 rounded-xl p-1 shadow-none">
                {[5, 10, 20].map((pageSize) => (
                  <DropdownMenuItem
                    key={pageSize}
                    onClick={() => table.setPageSize(pageSize)}
                    className="cursor-pointer text-xs">
                    {pageSize}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">
              Page {table.getState().pagination.pageIndex + 1} of{" "}
              {Math.max(1, table.getPageCount())}
            </span>

            <div className="ml-2 flex items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon-xs"
                onClick={() => table.setPageIndex(0)}
                disabled={!table.getCanPreviousPage()}
                className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground size-8 rounded-lg shadow-none disabled:opacity-40"
                aria-label="Go to first page">
                <ChevronsLeft className="size-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-xs"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground size-8 rounded-lg shadow-none disabled:opacity-40"
                aria-label="Go to previous page">
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-xs"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground size-8 rounded-lg shadow-none disabled:opacity-40"
                aria-label="Go to next page">
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-xs"
                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                disabled={!table.getCanNextPage()}
                className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground size-8 rounded-lg shadow-none disabled:opacity-40"
                aria-label="Go to last page">
                <ChevronsRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
