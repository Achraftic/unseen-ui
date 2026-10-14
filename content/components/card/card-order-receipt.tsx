/**
 * @title "Order Receipt Card"
 * @description "Point of sale transaction card showing order number, cashier, line items, status badge, and total with scalloped ticket stub cutout effect."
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
    <div className="w-full max-w-sm rounded-t-2xl rounded-b-none bg-card text-card-foreground p-4 pb-8 [-webkit-mask-image:radial-gradient(circle_at_50%_100%,transparent_8px,#000_8.5px)] [-webkit-mask-repeat:repeat-x] [-webkit-mask-size:24px_100%] [mask-image:radial-gradient(circle_at_50%_100%,transparent_8px,#000_8.5px)] [mask-repeat:repeat-x] [mask-size:24px_100%] sm:p-5 sm:pb-9">
      <div className="flex items-center justify-between pb-2">
        <div>
          <span className="font-medium text-base text-foreground">Order #{order.id}</span>
          <p className="text-muted-foreground text-xs">{order.timestamp}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-0.5 font-medium text-success text-xs">
          <CheckCircle2 className="size-3" />
          {order.status}
        </span>
      </div>

      <div className="mt-4 space-y-2">
        <span className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
          Items Ordered
        </span>
        <div className="space-y-1.5">
          {order.items.map((item) => (
            <div key={item.name} className="flex items-center justify-between text-xs">
              <span className="text-foreground">
                {item.qty}x {item.name}
              </span>
              <span className="text-muted-foreground">{item.price}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-1.5 pt-1 text-xs">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span>{order.subtotal}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Tax</span>
          <span>{order.tax}</span>
        </div>
        <div className="flex justify-between pt-1 font-medium text-foreground text-sm">
          <span>Total Paid</span>
          <span>{order.total}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl bg-muted p-2.5 text-muted-foreground text-xs">
        <CreditCard className="size-4 text-primary" />
        <span>Paid via {order.paymentMethod}</span>
      </div>
    </div>
  );
}
