"use client";

import { CheckCircle2 } from "lucide-react";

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
    <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center justify-between border-zinc-200 border-b pb-3 dark:border-zinc-800">
        <div>
          <span className="font-medium text-base text-zinc-900 dark:text-zinc-100">
            Order #{order.id}
          </span>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">{order.timestamp}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-medium text-emerald-700 text-xs dark:bg-emerald-950/60 dark:text-emerald-300">
          <CheckCircle2 className="size-3" />
          {order.status}
        </span>
      </div>

      <div className="mt-4 space-y-2">
        <span className="font-semibold text-xs text-zinc-500 uppercase tracking-wider dark:text-zinc-400">
          Items Ordered
        </span>
        <div className="space-y-1.5">
          {order.items.map((item, i) => (
            <div key={i} className="flex items-center justify-between text-xs">
              <span className="text-zinc-900 dark:text-zinc-100">
                {item.qty}x {item.name}
              </span>
              <span className="font-mono text-zinc-500 dark:text-zinc-400">{item.price}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-1.5 border-zinc-200 border-t pt-3 text-xs dark:border-zinc-800">
        <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
          <span>Subtotal</span>
          <span className="font-mono text-zinc-700 dark:text-zinc-300">{order.subtotal}</span>
        </div>
        <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
          <span>Tax</span>
          <span className="font-mono text-zinc-700 dark:text-zinc-300">{order.tax}</span>
        </div>
        <div className="flex justify-between border-zinc-200 border-t pt-2 font-medium text-sm text-zinc-900 dark:border-zinc-800 dark:text-zinc-100">
          <span>Total</span>
          <span className="font-mono text-blue-600 dark:text-blue-400">{order.total}</span>
        </div>
      </div>
    </div>
  );
}
