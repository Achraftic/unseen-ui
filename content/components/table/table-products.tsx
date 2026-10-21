/**
 * @title "Footwear & Sneaker Inventory Table"
 * @description "Clean product inventory datagrid powered by TanStack Table featuring search, status filtering, category tabs, column sorting, row selection, and quick actions."
 */
"use client";

import {
  flexRender,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";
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
  Ellipsis,
  Package,
  Search,
  Trash2,
  X,
} from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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

export type ProductStatus = "In Stock" | "Low Stock" | "Backordered" | "Out of Stock";
export type ProductCategory = "All" | "Running" | "Training" | "Casual" | "Lifestyle";

export interface ProductItem {
  id: string;
  name: string;
  sku: string;
  category: "Running" | "Training" | "Casual" | "Lifestyle";
  stock: number;
  price: number;
  status: ProductStatus;
  imageUrl: string;
  description: string;
}

const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: "prod-1",
    name: "Modern Blue/Purple Sneakers",
    sku: "SNK-BLU-99",
    category: "Running",
    stock: 142,
    price: 85,
    status: "In Stock",
    imageUrl:
      "https://cdn.scenesku.com/scene-packs/1efd6c4d-debe-4b15-a3b0-9c97a36e6b99/a1118bf4-5d6b-478e-9ca4-50b936336e05.webp",
    description: "Breathable mesh upper with cushioned responsive sole",
  },
  {
    id: "prod-2",
    name: "Women's Pink Training Shoes",
    sku: "SNK-PNK-85",
    category: "Training",
    stock: 38,
    price: 80,
    status: "In Stock",
    imageUrl:
      "https://cdn.scenesku.com/scene-packs/a3c827cf-0ae5-4827-af09-7ea18d8d2885/fab8331b-ad60-4e5e-9d55-2fca5e4623a5.webp",
    description: "Lightweight, flexible sole engineered for high-mobility training",
  },
  {
    id: "prod-3",
    name: "Women's White Canvas Low-Top",
    sku: "SNK-WHT-64",
    category: "Casual",
    stock: 8,
    price: 65,
    status: "Low Stock",
    imageUrl:
      "https://cdn.scenesku.com/scene-packs/6e323896-008c-408c-aa4a-9f45b4e34d64/d4280864-9919-4f04-987e-cff75a43a54f.webp",
    description: "Classic vulcanized canvas with reinforced contrast eyelets",
  },
  {
    id: "prod-4",
    name: "Fluorescent Green Running Shoes",
    sku: "SNK-GRN-9B",
    category: "Running",
    stock: 52,
    price: 100,
    status: "In Stock",
    imageUrl:
      "https://cdn.scenesku.com/scene-packs/1b89d2cd-70e5-4a9e-9264-5a2c3ca4199b/99e207af-8d72-4201-b4ca-074e19fb0e4b.webp",
    description: "High-visibility performance knit with dual-density foam",
  },
  {
    id: "prod-5",
    name: "Men's Gray Low-Top Sneakers",
    sku: "SNK-GRY-A4",
    category: "Lifestyle",
    stock: 0,
    price: 65,
    status: "Backordered",
    imageUrl:
      "https://cdn.scenesku.com/scene-packs/a8aa6cb1-670e-455a-9c58-ba4c32fe50a4/949ccd1d-a088-403e-8067-f4d2eea362f4.webp",
    description: "Monochrome everyday profile with padded ankle support",
  },
  {
    id: "prod-6",
    name: "Velocity Blue Sprint Edition",
    sku: "SNK-BLU-PRO",
    category: "Running",
    stock: 14,
    price: 115,
    status: "Low Stock",
    imageUrl:
      "https://cdn.scenesku.com/scene-packs/1efd6c4d-debe-4b15-a3b0-9c97a36e6b99/fe522981-017f-470f-a290-8ea3d4605e9f.webp",
    description: "Streamlined aerodynamic chassis with lateral heel lock",
  },
  {
    id: "prod-7",
    name: "Rose Air Knit Trainer",
    sku: "SNK-ROSE-TR",
    category: "Training",
    stock: 0,
    price: 95,
    status: "Out of Stock",
    imageUrl:
      "https://cdn.scenesku.com/scene-packs/a3c827cf-0ae5-4827-af09-7ea18d8d2885/ac24dbd5-7db2-4666-a51c-352e6621f5c1.webp",
    description: "Seamless breathable knit with targeted arch reinforcement",
  },
  {
    id: "prod-8",
    name: "Volt High-Impact Racer",
    sku: "SNK-VOLT-RC",
    category: "Running",
    stock: 29,
    price: 125,
    status: "In Stock",
    imageUrl:
      "https://cdn.scenesku.com/scene-packs/1b89d2cd-70e5-4a9e-9264-5a2c3ca4199b/a2bcecda-c973-4838-adb6-4caa9e164891.webp",
    description: "Competition-grade lightweight plate with responsive toe spring",
  },
];

const CATEGORIES: ProductCategory[] = ["All", "Running", "Training", "Casual", "Lifestyle"];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function TableProducts() {
  const [data, setData] = React.useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [sorting, setSorting] = React.useState<SortingState>([{ id: "name", desc: false }]);
  const [globalFilter, setGlobalFilter] = React.useState<string>("");
  const [categoryFilter, setCategoryFilter] = React.useState<ProductCategory>("All");
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

  // Handlers
  const handleDeleteProduct = React.useCallback((productId: string) => {
    setData((prev) => prev.filter((p) => p.id !== productId));
    setRowSelection((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  }, []);

  const handleDuplicateProduct = React.useCallback((product: ProductItem) => {
    const clone: ProductItem = {
      ...product,
      id: `prod-${Date.now()}`,
      name: `${product.name} (Copy)`,
      sku: `${product.sku}-CP`,
    };
    setData((prev) => [clone, ...prev]);
  }, []);

  const handleBulkDelete = React.useCallback(() => {
    const selectedIds = Object.keys(rowSelection).filter((id) => rowSelection[id]);
    if (selectedIds.length === 0) return;
    setData((prev) => prev.filter((p) => !selectedIds.includes(p.id)));
    setRowSelection({});
  }, [rowSelection]);

  const handleBulkStatus = React.useCallback(
    (status: ProductStatus) => {
      const selectedIds = Object.keys(rowSelection).filter((id) => rowSelection[id]);
      if (selectedIds.length === 0) return;
      setData((prev) =>
        prev.map((p) => (selectedIds.includes(p.id) ? { ...p, status } : p)),
      );
      setRowSelection({});
    },
    [rowSelection],
  );

  // Column definitions
  const columns = React.useMemo<ColumnDef<ProductItem>[]>(() => {
    return [
      {
        id: "select",
        header: ({ table }) => (
          <div className="flex items-center justify-center">
            <Checkbox
              checked={
                table.getIsAllPageRowsSelected() ||
                (table.getIsSomePageRowsSelected() && "indeterminate")
              }
              onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
              aria-label="Select all products"
              className="size-4"
            />
          </div>
        ),
        cell: ({ row }) => (
          <div className="flex items-center justify-center">
            <Checkbox
              checked={row.getIsSelected()}
              onCheckedChange={(value) => row.toggleSelected(!!value)}
              aria-label={`Select ${row.original.name}`}
              className="size-4"
            />
          </div>
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "name",
        header: ({ column }) => {
          const isSorted = column.getIsSorted();
          return (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => column.toggleSorting(isSorted === "asc")}
              className="-ml-3 h-8 text-xs font-medium text-muted-foreground hover:text-foreground active:scale-[0.97] transition-transform duration-160 ease-out"
              aria-sort={
                isSorted === "asc" ? "ascending" : isSorted === "desc" ? "descending" : "none"
              }>
              Product &amp; SKU
              {isSorted === "asc" ? (
                <ArrowUp className="ml-1.5 size-3.5" aria-hidden="true" />
              ) : isSorted === "desc" ? (
                <ArrowDown className="ml-1.5 size-3.5" aria-hidden="true" />
              ) : (
                <ArrowUpDown className="ml-1.5 size-3.5 opacity-40" aria-hidden="true" />
              )}
            </Button>
          );
        },
        cell: ({ row }) => {
          const product = row.original;
          return (
            <div className="flex items-center gap-3">
              <div className="relative size-10 shrink-0 overflow-hidden rounded-xl bg-muted/60 ring-1 ring-border/20 sm:size-11">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  sizes="44px"
                  className="object-cover transition-transform duration-200 ease-out hover:scale-105"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="truncate font-medium text-foreground text-sm">
                  {product.name}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-muted-foreground tracking-tight">
                    {product.sku}
                  </span>
                  <span className="hidden text-muted-foreground/60 text-xs sm:inline">
                    &bull;
                  </span>
                  <span className="hidden text-muted-foreground text-xs truncate max-w-[200px] sm:inline">
                    {product.description}
                  </span>
                </div>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "category",
        header: () => (
          <span className="text-xs font-medium text-muted-foreground">Category</span>
        ),
        cell: ({ row }) => (
          <Badge
            variant="secondary"
            className="rounded-lg bg-muted/60 font-normal text-muted-foreground text-xs shadow-none border-0">
            {row.original.category}
          </Badge>
        ),
      },
      {
        accessorKey: "status",
        header: () => (
          <span className="text-xs font-medium text-muted-foreground">Status</span>
        ),
        cell: ({ row }) => {
          const status = row.original.status;
          const statusConfig = {
            "In Stock": {
              badgeVariant: "success" as const,
              dotClass: "bg-emerald-500",
            },
            "Low Stock": {
              badgeVariant: "warning" as const,
              dotClass: "bg-amber-500",
            },
            Backordered: {
              badgeVariant: "info" as const,
              dotClass: "bg-sky-500",
            },
            "Out of Stock": {
              badgeVariant: "destructive" as const,
              dotClass: "bg-rose-500",
            },
          }[status];

          return (
            <Badge
              variant={statusConfig.badgeVariant}
              className="gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-normal shadow-none border-0">
              <span className={cn("size-1.5 rounded-full", statusConfig.dotClass)} />
              {status}
            </Badge>
          );
        },
      },
      {
        accessorKey: "stock",
        header: ({ column }) => {
          const isSorted = column.getIsSorted();
          return (
            <div className="text-right">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => column.toggleSorting(isSorted === "asc")}
                className="-mr-3 h-8 text-xs font-medium text-muted-foreground hover:text-foreground active:scale-[0.97] transition-transform duration-160 ease-out"
                aria-sort={
                  isSorted === "asc" ? "ascending" : isSorted === "desc" ? "descending" : "none"
                }>
                Inventory
                {isSorted === "asc" ? (
                  <ArrowUp className="ml-1.5 size-3.5" aria-hidden="true" />
                ) : isSorted === "desc" ? (
                  <ArrowDown className="ml-1.5 size-3.5" aria-hidden="true" />
                ) : (
                  <ArrowUpDown className="ml-1.5 size-3.5 opacity-40" aria-hidden="true" />
                )}
              </Button>
            </div>
          );
        },
        cell: ({ row }) => {
          const stock = row.original.stock;
          return (
            <div className="text-right">
              <span className="text-sm tabular-nums text-foreground">
                {stock} units
              </span>
            </div>
          );
        },
      },
      {
        accessorKey: "price",
        header: ({ column }) => {
          const isSorted = column.getIsSorted();
          return (
            <div className="text-right">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => column.toggleSorting(isSorted === "asc")}
                className="-mr-3 h-8 text-xs font-medium text-muted-foreground hover:text-foreground active:scale-[0.97] transition-transform duration-160 ease-out"
                aria-sort={
                  isSorted === "asc" ? "ascending" : isSorted === "desc" ? "descending" : "none"
                }>
                Unit Price
                {isSorted === "asc" ? (
                  <ArrowUp className="ml-1.5 size-3.5" aria-hidden="true" />
                ) : isSorted === "desc" ? (
                  <ArrowDown className="ml-1.5 size-3.5" aria-hidden="true" />
                ) : (
                  <ArrowUpDown className="ml-1.5 size-3.5 opacity-40" aria-hidden="true" />
                )}
              </Button>
            </div>
          );
        },
        cell: ({ row }) => (
          <div className="text-right">
            <span className="font-medium text-sm tabular-nums text-foreground">
              {formatCurrency(row.original.price)}
            </span>
          </div>
        ),
      },
      {
        id: "actions",
        header: () => <span className="sr-only">Actions</span>,
        cell: ({ row }) => {
          const product = row.original;
          return (
            <div className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8 text-muted-foreground hover:text-foreground active:scale-[0.97] transition-transform duration-160 ease-out"
                    aria-label={`Actions for ${product.name}`}>
                    <Ellipsis className="size-4" aria-hidden="true" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44 shadow-none">
                  <DropdownMenuItem
                    onClick={() => handleDuplicateProduct(product)}
                    className="cursor-pointer text-xs">
                    Duplicate Product
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      setData((prev) =>
                        prev.map((p) =>
                          p.id === product.id
                            ? {
                                ...p,
                                stock: p.stock + 10,
                                status: "In Stock",
                              }
                            : p,
                        ),
                      )
                    }
                    className="cursor-pointer text-xs">
                    Restock (+10 units)
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => handleDeleteProduct(product.id)}
                    className="cursor-pointer text-destructive text-xs focus:text-destructive">
                    Archive Product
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
  }, [handleDeleteProduct, handleDuplicateProduct]);

  // Filtering data
  const filteredData = React.useMemo(() => {
    return data.filter((item) => {
      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;
      if (!matchesCategory) return false;

      if (!globalFilter.trim()) return true;
      const query = globalFilter.toLowerCase();
      return (
        item.name.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    });
  }, [data, categoryFilter, globalFilter]);

  const table = useLegacyTable({
    data: filteredData,
    columns,
    getRowId: (row) => row.id,
    state: {
      sorting,
      rowSelection,
    },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 5,
      },
    },
  });

  const selectedCount = Object.keys(rowSelection).filter((id) => rowSelection[id]).length;

  return (
    <div className="w-full space-y-5 rounded-2xl bg-card p-5 text-card-foreground shadow-none sm:rounded-3xl sm:p-7 md:p-8">
      {/* Header section */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="font-medium text-foreground text-lg tracking-tight sm:text-xl">
              Footwear &amp; Sneaker Inventory
            </h2>
            <Badge
              variant="secondary"
              className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-normal text-muted-foreground border-0 shadow-none">
              {data.length} Total SKUs
            </Badge>
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm">
            Monitor footwear stock levels, SKU pricing, and warehouse fulfillment status.
          </p>
        </div>
      </div>

      {/* Toolbar controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Search Input */}
        <div className="relative w-full max-w-xs">
          <Search
            className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Search footwear or SKU..."
            className="h-9 pl-8 pr-8 text-xs sm:text-sm bg-muted/40 border-0 focus-visible:ring-1 focus-visible:ring-ring shadow-none rounded-xl"
            aria-label="Search products"
          />
          {globalFilter && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setGlobalFilter("")}
              className="absolute right-1 top-1/2 size-6 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search">
              <X className="size-3" aria-hidden="true" />
            </Button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {CATEGORIES.map((cat) => {
            const isActive = categoryFilter === cat;
            return (
              <Button
                key={cat}
                type="button"
                variant={isActive ? "default" : "ghost"}
                size="sm"
                onClick={() => setCategoryFilter(cat)}
                className={cn(
                  "h-8 rounded-xl px-3 text-xs font-medium transition-all active:scale-[0.97] duration-160 ease-out shadow-none",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}>
                {cat}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Contextual Bulk Action Bar */}
      {selectedCount > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-accent/30 p-2.5 text-xs">
          <div className="flex items-center gap-2 pl-1.5">
            <span className="font-medium text-foreground">
              {selectedCount} {selectedCount === 1 ? "product" : "products"} selected
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => handleBulkStatus("In Stock")}
              className="h-7 text-xs text-muted-foreground hover:text-foreground active:scale-[0.97] transition-transform duration-160 ease-out">
              <Check className="mr-1 size-3" />
              Mark In Stock
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleBulkDelete}
              className="h-7 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive active:scale-[0.97] transition-transform duration-160 ease-out">
              <Trash2 className="mr-1 size-3" />
              Delete Selected
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setRowSelection({})}
              className="h-7 text-xs shadow-none active:scale-[0.97] transition-transform duration-160 ease-out">
              Deselect
            </Button>
          </div>
        </div>
      )}

      {/* Table Container */}
      <div className="overflow-hidden rounded-xl bg-card">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-border/40 hover:bg-transparent">
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="h-10 text-xs">
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="border-border/30 hover:bg-muted/40 transition-colors">
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-3 text-xs">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-32 text-center">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <Package className="size-6 text-muted-foreground/50" aria-hidden="true" />
                    <p className="text-muted-foreground text-sm">No products match your criteria.</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col items-center justify-between gap-3 pt-2 text-xs text-muted-foreground sm:flex-row">
        <div>
          Showing{" "}
          <span className="tabular-nums font-medium text-foreground">
            {table.getRowModel().rows.length > 0
              ? table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1
              : 0}
          </span>{" "}
          to{" "}
          <span className="tabular-nums font-medium text-foreground">
            {Math.min(
              (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
              filteredData.length,
            )}
          </span>{" "}
          of <span className="tabular-nums font-medium text-foreground">{filteredData.length}</span>{" "}
          items
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="h-8 gap-1 text-xs shadow-none active:scale-[0.97] transition-transform duration-160 ease-out"
            aria-label="Previous page">
            <ChevronLeft className="size-3.5" aria-hidden="true" />
            Previous
          </Button>
          <span className="tabular-nums px-1 text-xs">
            {table.getState().pagination.pageIndex + 1} / {table.getPageCount() || 1}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="h-8 gap-1 text-xs shadow-none active:scale-[0.97] transition-transform duration-160 ease-out"
            aria-label="Next page">
            Next
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
