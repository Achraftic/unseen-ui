/**
 * @title "Order Receipt Card"
 * @description "Point of sale transaction card showing order number, cashier, line items, status badge, and total."
 */
"use client";

import { CheckCircle2, CreditCard } from "lucide-react";

export default function CardOrderReceipt() {
  const order = {
    id: "ORD-0094",
    cashier: "Alex M.",
    timestamp: "Today, 10:42 AM",
    paymentMethod: "Credit Card (•••• 4129)",
    items: [
      { name: "Caramel Macchiato (Large)", qty: 2, price: "$9.00" },
      { name: "Almond Croissant", qty: 1, price: "$4.50" },
      { name: "Avocado Toast", qty: 1, price: "$11.00" },
    ],
    subtotal: "$24.50",
    tax: "$2.20",
    total: "$26.70",
    status: "Completed",
  };

  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div>
          <span className="font-medium text-base text-foreground">Order #{order.id}</span>
          <p className="text-xs text-muted-foreground">{order.timestamp}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="size-3" />
          {order.status}
        </span>
      </div>

      <div className="mt-4 space-y-2">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Items Ordered
        </span>
        <div className="space-y-1.5">
          {order.items.map((item, i) => (
            <div key={i} className="flex items-center justify-between text-xs">
              <span className="text-foreground">
                {item.qty}x {item.name}
              </span>
              <span className="font-mono text-muted-foreground">{item.price}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-1.5 border-t border-border pt-3 text-xs">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span>{order.subtotal}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Tax</span>
          <span>{order.tax}</span>
        </div>
        <div className="flex justify-between border-t border-border pt-2 font-medium text-sm text-foreground">
          <span>Total Paid</span>
          <span>{order.total}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl bg-muted/60 p-2.5 text-xs text-muted-foreground">
        <CreditCard className="size-4 text-primary" />
        <span>Paid via {order.paymentMethod}</span>
      </div>
    </div>
  );
}
