/**
 * @title "Interactive Hover Card"
 * @description "E-commerce product card with backdrop blur price tag, specifications, and action buttons."
 */
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

const IMAGE_URL =
  "https://images.unsplash.com/photo-1488161628813-04466f872be2?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=600";

const cardData = {
  title: "Solar Explorer Backpack",
  subtitle: "All-weather travel pack — 28L",
  price: "$129.99",
  tags: ["outdoor", "travel", "solar"],
  weight: "1.35kg",
  warranty: "2 years",
};

export default function CardWithHover() {
  return (
    <div className="relative z-0 mx-auto h-max w-80 overflow-hidden rounded bg-neutral-900 text-neutral-100 shadow-neutral-400 shadow-sm dark:shadow-neutral-700">
      <Image
        src={IMAGE_URL}
        alt={cardData.title}
        width={320}
        height={400}
        className="absolute -z-1 size-full object-cover brightness-95"
      />
      <span className="absolute top-4 left-4 rounded bg-neutral-900/40 px-2 py-1 text-xs backdrop-blur-2xl">
        {cardData.price}
      </span>
      <div className="flex h-96 w-full items-end p-4">
        <div className="flex w-full flex-col gap-2">
          <div className="flex flex-col">
            <h3 className="font-medium text-lg text-white">{cardData.title}</h3>
            <span className="text-neutral-300 text-xs">{cardData.subtitle}</span>
          </div>

          <div className="flex gap-1">
            {cardData.tags.map((tag, i) => (
              <span className="border border-white/20 px-1 text-xs opacity-75" key={i}>
                {tag}
              </span>
            ))}
          </div>

          <div className="flex w-full gap-1.5 pt-1">
            <Button
              className="shrink-0 bg-transparent border border-white/20 backdrop-blur-2xl hover:bg-neutral-700"
              size="sm"
            >
              Buy
            </Button>
            <Button variant="secondary" className="flex-1" size="sm">
              Add to Cart
            </Button>
          </div>

          <div className="flex items-center gap-6 border-neutral-700 border-t pt-2 text-[11px] text-neutral-400">
            <p>
              Weight: <span className="text-neutral-200">{cardData.weight}</span>
            </p>
            <p>
              Warranty: <span className="text-neutral-200">{cardData.warranty}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
