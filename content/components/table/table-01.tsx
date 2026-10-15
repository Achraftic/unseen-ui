/**
 * @title "Product Inventory Table"
 * @description "Clean data table showing product thumbnail, name, SKU, stock status badge, and price."
 */
"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Ellipsis } from "lucide-react";

interface ProductRow {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: string;
  status: "In Stock" | "Low Stock" | "Out of Stock";
  imageUrl: string;
}

const PRODUCTS: ProductRow[] = [
  {
    id: "PROD-001",
    name: "Ergonomic Mechanical Keyboard",
    category: "Accessories",
    stock: 142,
    price: "$129.99",
    status: "In Stock",
    imageUrl:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=100&auto=format&fit=crop&q=80",
  },
  {
    id: "PROD-002",
    name: "Wireless Noise-Canceling Headphones",
    category: "Audio",
    stock: 24,
    price: "$249.50",
    status: "In Stock",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&auto=format&fit=crop&q=80",
  },
  {
    id: "PROD-003",
    name: "Ultra-Wide 4K Gaming Monitor",
    category: "Displays",
    stock: 5,
    price: "$699.00",
    status: "Low Stock",
    imageUrl:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=100&auto=format&fit=crop&q=80",
  },
  {
    id: "PROD-004",
    name: "Precision Aluminum Laptop Stand",
    category: "Accessories",
    stock: 0,
    price: "$49.99",
    status: "Out of Stock",
    imageUrl:
      "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?w=100&auto=format&fit=crop&q=80",
  },
  {
    id: "PROD-005",
    name: "USB-C Multi-Port Thunderbolt Dock",
    category: "Hardware",
    stock: 78,
    price: "$179.00",
    status: "In Stock",
    imageUrl:
      "https://images.unsplash.com/photo-1544652478-6653e09f18a2?w=100&auto=format&fit=crop&q=80",
  },
];

export default function Table01() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-border bg-card text-card-foreground">
      <div className="p-3.5 pb-2 sm:p-5 sm:pb-3">
        <h3 className="font-medium text-base text-foreground sm:text-lg">Recent Inventory</h3>
        <p className="text-muted-foreground text-xs sm:text-sm">
          Monitor your catalog, warehouse availability, and unit pricing.
        </p>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[60px] sm:w-[80px]">Item</TableHead>
            <TableHead>Product Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Stock</TableHead>
            <TableHead className="text-right">Price</TableHead>
            <TableHead className="w-8 text-right">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PRODUCTS.map((item) => (
            <TableRow key={item.id} className="hover:bg-muted/40">
              <TableCell>
                <div className="relative size-10 overflow-hidden rounded-lg border border-border bg-muted">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
              </TableCell>
              <TableCell className="min-w-[140px] whitespace-normal font-medium text-foreground sm:min-w-0">
                {item.name}
                <span className="block text-[10px] text-muted-foreground">{item.id}</span>
              </TableCell>
              <TableCell className="text-muted-foreground">{item.category}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    item.status === "In Stock"
                      ? "success"
                      : item.status === "Low Stock"
                        ? "secondary"
                        : "destructive"
                  }>
                  {item.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right font-mono text-foreground tabular-nums">
                {item.stock}
              </TableCell>
              <TableCell className="text-right font-medium font-mono text-foreground tabular-nums">
                {item.price}
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="icon-xs"
                  className="size-7 text-muted-foreground hover:text-foreground"
                  aria-label={`Actions for ${item.name}`}>
                  <Ellipsis className="size-3.5" aria-hidden="true" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
